import { NextResponse } from 'next/server'
import { z } from 'zod'
import { resend, hasEmailTransport } from '@/lib/email'
import { BRAND } from '@/lib/utils'
import dbConnect from '@/lib/mongodb'
import InquiryModel from '@/lib/models/Inquiry'
import { getPostHogClient } from '@/lib/posthog-server'
import { verifyRecaptcha } from '@/lib/recaptcha'

export const runtime = 'nodejs'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  projectType: z.string().min(1),
  budget: z.string().min(1),
  timeline: z.string().min(1),
  services: z.array(z.string()).min(1),
  message: z.string().min(10),
  recaptchaToken: z.string().min(1),
})

export async function POST(req: Request) {
  const distinctId = req.headers.get('X-POSTHOG-DISTINCT-ID') ?? 'anonymous'
  let payload: unknown
  try {
    payload = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const parsed = schema.safeParse(payload)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid input', details: parsed.error.flatten() },
      { status: 422 },
    )
  }

  const { recaptchaToken, ...data } = parsed.data
  const captcha = await verifyRecaptcha(recaptchaToken, 'quote_submit')
  if (!captcha.ok) {
    return NextResponse.json(
      { error: captcha.unavailable ? 'Spam protection is temporarily unavailable.' : 'Please complete the spam check and try again.' },
      { status: captcha.unavailable ? 503 : 400 },
    )
  }

  try {
    await dbConnect()
    await InquiryModel.create({ type: 'quote', ...data })
  } catch (err) {
    console.error('[quote] db save error', err)
  }

  const posthog = getPostHogClient()
  posthog.identify({ distinctId, properties: { name: data.name, email: data.email, company: data.company } })
  posthog.capture({
    distinctId,
    event: 'quote_request_received',
    properties: {
      project_type: data.projectType,
      budget: data.budget,
      timeline: data.timeline,
      services: data.services,
      services_count: data.services.length,
    },
  })

  const destination = process.env.CONTACT_EMAIL ?? BRAND.email

  if (!hasEmailTransport() || !resend) {
    console.info('[quote] received (email transport not configured)', {
      ...data,
      message: data.message.slice(0, 80),
    })
    await posthog.flush()
    return NextResponse.json({ ok: true })
  }

  try {
    await resend.emails.send({
      from: `TechParadice Website <no-reply@${new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://techparadice.com').hostname}>`,
      to: destination,
      replyTo: data.email,
      subject: `New quote request: ${data.name}${data.company ? ` @ ${data.company}` : ''}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        data.company ? `Company: ${data.company}` : null,
        `Project type: ${data.projectType}`,
        `Budget: ${data.budget}`,
        `Timeline: ${data.timeline}`,
        `Services: ${data.services.join(', ')}`,
        '',
        'Message:',
        data.message,
      ]
        .filter(Boolean)
        .join('\n'),
    })
  } catch (err) {
    console.error('[quote] resend error', err)
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 })
  }

  await posthog.flush()
  return NextResponse.json({ ok: true })
}
