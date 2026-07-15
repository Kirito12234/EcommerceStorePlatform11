import { Trash2 } from 'lucide-react'
import { formatCurrency } from '../utils/formatters.js'

function AdminProductsTable({ products = [], deletingId, onDelete }) {
  if (!products.length) {
    return (
      <p className="rounded-2xl border border-dashed border-black/15 bg-white px-6 py-12 text-center text-sm text-black/55">
        No products found.
      </p>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
      <div className="hidden grid-cols-[1.8fr,1.2fr,0.7fr,0.7fr,0.6fr] gap-4 bg-[#fafafa] px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-black/45 md:grid">
        <p>Product</p>
        <p>Seller</p>
        <p>Stock</p>
        <p>Price</p>
        <p className="text-right">Action</p>
      </div>

      <div className="divide-y divide-black/10">
        {products.map((product) => {
          const stock = Number(product.stock ?? 0)
          const lowStock = stock > 0 && stock <= 5

          return (
            <div
              className="grid gap-3 px-6 py-4 md:grid-cols-[1.8fr,1.2fr,0.7fr,0.7fr,0.6fr] md:items-center"
              key={product._id}
            >
              <p className="text-sm font-medium text-black">{product.name}</p>
              <p className="truncate text-sm text-black/60">{product.sellerId?.name || 'Unknown'}</p>
              <p className={`text-sm ${lowStock ? 'font-medium text-brand' : 'text-black/60'}`}>
                {stock}
                {stock === 0 ? ' (out)' : lowStock ? ' (low)' : ''}
              </p>
              <p className="text-sm font-medium text-brand">{formatCurrency(product.price)}</p>
              <div className="md:text-right">
                <button
                  aria-label={`Delete ${product.name}`}
                  className="inline-flex items-center gap-1 border border-brand/30 px-3 py-2 text-xs font-medium text-brand transition hover:bg-brand hover:text-white disabled:opacity-50"
                  disabled={deletingId === product._id}
                  onClick={() => onDelete?.(product)}
                  type="button"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Delete
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default AdminProductsTable
