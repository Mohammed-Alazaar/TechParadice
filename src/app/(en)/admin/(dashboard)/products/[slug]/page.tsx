export const dynamic = 'force-dynamic'

import { notFound } from 'next/navigation'
import dbConnect from '@/lib/mongodb'
import ProductModel from '@/lib/models/Product'
import { ProductForm } from '../ProductForm'

type Params = { params: { slug: string } }

export default async function EditProductPage({ params }: Params) {
  await dbConnect()
  const product = await ProductModel.findOne({ slug: params.slug }).lean()
  if (!product) notFound()

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-white">Edit Product</h1>
      <div className="mt-6">
        <ProductForm initialData={JSON.parse(JSON.stringify(product))} />
      </div>
    </div>
  )
}
