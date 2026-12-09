export const dynamic = 'force-dynamic'

import Link from 'next/link'
import { Plus, ExternalLink } from 'lucide-react'
import dbConnect from '@/lib/mongodb'
import ProductModel from '@/lib/models/Product'
import { ensureContentMigrated } from '@/lib/content-migration'

export default async function AdminProductsPage() {
  await dbConnect()
  await ensureContentMigrated()
  const products = await ProductModel.find({}).sort({ order: 1, createdAt: 1 }).lean()

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">Products</h1>
          <p className="mt-1 text-[14px] text-white/40">
            {products.length} {products.length === 1 ? 'product' : 'products'} shown on{' '}
            <a href="/products" target="_blank" className="text-teal hover:underline">/products</a>, in the order below
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="flex items-center gap-2 rounded-lg bg-teal px-4 py-2 text-[13px] font-semibold text-void hover:opacity-90"
        >
          <Plus size={15} />
          New Product
        </Link>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="border-b border-white/10 bg-white/5">
              <th className="px-4 py-3 text-left font-medium text-white/50">Order</th>
              <th className="px-4 py-3 text-left font-medium text-white/50">Name</th>
              <th className="px-4 py-3 text-left font-medium text-white/50">Category</th>
              <th className="px-4 py-3 text-left font-medium text-white/50">English</th>
              <th className="px-4 py-3 text-left font-medium text-white/50">Arabic</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.slug} className="border-b border-white/5 hover:bg-white/[0.02]">
                <td className="px-4 py-3 text-white/50">{p.order}</td>
                <td className="px-4 py-3 font-medium text-white">{p.name}</td>
                <td className="px-4 py-3 text-white/50">{p.category}</td>
                <td className="px-4 py-3"><Status on={p.published !== false} /></td>
                <td className="px-4 py-3"><Status on={Boolean(p.publishedAr)} /></td>
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  {p.published !== false ? (
                    <a href={`/products/${p.slug}`} target="_blank" className="mr-4 inline-flex items-center gap-1 text-white/40 hover:text-teal">
                      View <ExternalLink size={11} />
                    </a>
                  ) : null}
                  <Link href={`/admin/products/${p.slug}`} className="text-white/40 hover:text-teal">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-white/30">
                  No products yet. While the list is empty, /products shows a &quot;coming soon&quot; message.{' '}
                  <Link href="/admin/products/new" className="text-teal hover:underline">
                    Add the first one.
                  </Link>
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Status({ on }: { on: boolean }) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${on ? 'bg-teal/20 text-teal' : 'bg-white/10 text-white/40'}`}>
      {on ? 'Published' : 'Draft'}
    </span>
  )
}
