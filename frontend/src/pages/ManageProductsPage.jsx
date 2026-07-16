import { useCallback, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import AdminLayout from '../components/AdminLayout.jsx'
import AdminProductsTable from '../components/AdminProductsTable.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import { deleteAdminProduct, getAdminProducts } from '../api/api.js'

function ManageProductsPage() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [productToDelete, setProductToDelete] = useState(null)
  const [deletingId, setDeletingId] = useState('')

  const loadProducts = useCallback(async () => {
    try {
      const data = await getAdminProducts()
      setProducts(Array.isArray(data) ? data : [])
    } catch {
      setProducts([])
    }
  }, [])

  useEffect(() => {
    let isMounted = true

    const run = async () => {
      try {
        const data = await getAdminProducts()
        if (isMounted) setProducts(Array.isArray(data) ? data : [])
      } catch {
        if (isMounted) setProducts([])
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }

    run()

    return () => {
      isMounted = false
    }
  }, [])

  const handleConfirmDelete = async () => {
    if (!productToDelete) return
    setDeletingId(productToDelete._id)
    try {
      await deleteAdminProduct(productToDelete._id)
      toast.success('Product deleted.')
      setProductToDelete(null)
      await loadProducts()
    } catch {
      // API client already shows an error toast.
    } finally {
      setDeletingId('')
    }
  }

  return (
    <AdminLayout breadcrumb="Manage Products" title="Manage Products">
      {isLoading ? (
        <p className="text-sm text-black/50">Loading products...</p>
      ) : (
        <AdminProductsTable
          deletingId={deletingId}
          onDelete={setProductToDelete}
          products={products}
        />
      )}

      <ConfirmDialog
        confirmLabel="Delete Product"
        loading={Boolean(deletingId)}
        message={`This permanently removes ${productToDelete?.name || 'this product'} from the store.`}
        onCancel={() => setProductToDelete(null)}
        onConfirm={handleConfirmDelete}
        open={Boolean(productToDelete)}
        title="Delete product?"
      />
    </AdminLayout>
  )
}

export default ManageProductsPage
