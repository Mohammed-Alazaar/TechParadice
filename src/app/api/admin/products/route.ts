import { NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import dbConnect from '@/lib/mongodb'
import ProductModel from '@/lib/models/Product'

export const runtime = 'nodejs'

export async function GET() {
  await dbConnect()
  const products = await ProductModel.find({}).sort({ order: 1, createdAt: 1 }).lean()
  return NextResponse.json(products)
}

export async function POST(req: Request) {
  await dbConnect()
  const body = await req.json()
  if (!body.slug && body.name) {
    body.slug = body.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  }
  if (!body.slug) {
    return NextResponse.json({ error: 'Slug is required' }, { status: 400 })
  }
  if (await ProductModel.exists({ slug: body.slug })) {
    return NextResponse.json({ error: `A product with the slug "${body.slug}" already exists` }, { status: 409 })
  }
  try {
    const product = await ProductModel.create(body)
    revalidateTag('products')
    return NextResponse.json(product, { status: 201 })
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Failed to save' }, { status: 400 })
  }
}
