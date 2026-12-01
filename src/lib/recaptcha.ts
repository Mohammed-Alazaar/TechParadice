type VerificationResult =
  | { ok: true }
  | { ok: false; unavailable: boolean }

export async function verifyRecaptcha(token: string, expectedAction: string): Promise<VerificationResult> {
  const secret = process.env.RECAPTCHA_SECRET_KEY
  if (!secret) {
    console.error('[recaptcha] RECAPTCHA_SECRET_KEY is not configured')
    return { ok: false, unavailable: true }
  }

  try {
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) return { ok: false, unavailable: true }

    const result = (await response.json()) as { success?: boolean; action?: string; score?: number }
    const accepted = result.success === true && result.action === expectedAction && (result.score ?? 0) >= 0.5
    return accepted ? { ok: true } : { ok: false, unavailable: false }
  } catch (error) {
    console.error('[recaptcha] verification request failed', error)
    return { ok: false, unavailable: true }
  }
}
