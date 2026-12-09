import { ProductForm } from '../ProductForm'

export default function NewProductPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-white">New Product</h1>
      <div className="mt-6">
        <ProductForm />
      </div>
    </div>
  )
}
