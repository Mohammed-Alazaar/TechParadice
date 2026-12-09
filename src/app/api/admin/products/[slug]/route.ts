import { NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import dbConnect from '@/lib/mongodb'
import ProductModel from '@/lib/models/Product'

export const runtime = 'nodejs'

type Params = { params: { slug: string } }

export async function GET(_req: Request, { params }: Params) {
  await dbConnect()
  const product = await ProductModel.findOne({ slug: params.slug }).lean()
  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(product)
}

export async function PUT(req: Request, { params }: Params) {
  await dbConnect()
  const body = await req.json()
  if (body.slug && body.slug !== params.slug && (await ProductModel.exists({ slug: body.slug }))) {
    return NextResponse.json({ error: `A product with the slug "${body.slug}" already exists` }, { status: 409 })
  }
  try {
    const product = await ProductModel.findOneAndUpdate({ slug: params.slug }, body, {
      new: true,
      runValidators: true,
    })
    if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    revalidateTag('products')
    return NextResponse.json(product)
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Failed to save' }, { status: 400 })
  }
}

export async function DELETE(_req: Request, { params }: Params) {
  await dbConnect()
  await ProductModel.findOneAndDelete({ slug: params.slug })
  revalidateTag('products')
  return NextResponse.json({ ok: true })
}
