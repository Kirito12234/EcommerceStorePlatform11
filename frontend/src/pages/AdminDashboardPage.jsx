import { useCallback, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import AdminProductsTable from '../components/AdminProductsTable.jsx'
import AdminStatsGrid from '../components/AdminStatsGrid.jsx'
import AdminUsersTable from '../components/AdminUsersTable.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import {
  deleteAdminProduct,
  deleteAdminUser,
  getAdminProducts,
  getAdminStats,
  getAdminUsers,
} from '../api/api.js'

const TABS = [
  { key: 'users', label: 'Manage Users' },
  { key: 'products', label: 'Manage Products' },
]

function AdminDashboardPage() {
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('users')
  const [searchTerm, setSearchTerm] = useState('')
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deletingId, setDeletingId] = useState('')

  const loadAll = useCallback(async () => {
    const [statsRes, usersRes, productsRes] = await Promise.allSettled([
      getAdminStats(),
      getAdminUsers(),
      getAdminProducts(),
    ])
    if (statsRes.status === 'fulfilled') setStats(statsRes.value)
    setUsers(usersRes.status === 'fulfilled' && Array.isArray(usersRes.value) ? usersRes.value : [])
    setProducts(
      productsRes.status === 'fulfilled' && Array.isArray(productsRes.value) ? productsRes.value : [],
    )
  }, [])

  useEffect(() => {
    let isMounted = true

    const run = async () => {
      const [statsRes, usersRes, productsRes] = await Promise.allSettled([
        getAdminStats(),
        getAdminUsers(),
        getAdminProducts(),
      ])
      if (!isMounted) return
      if (statsRes.status === 'fulfilled') setStats(statsRes.value)
      setUsers(usersRes.status === 'fulfilled' && Array.isArray(usersRes.value) ? usersRes.value : [])
      setProducts(
        productsRes.status === 'fulfilled' && Array.isArray(productsRes.value) ? productsRes.value : [],
      )
      setIsLoading(false)
    }

    run()

    return () => {
      isMounted = false
    }
  }, [])

  const term = searchTerm.trim().toLowerCase()

  const filteredUsers = useMemo(() => {
    if (!term) return users
    return users.filter((user) => `${user.name || ''} ${user.email || ''}`.toLowerCase().includes(term))
  }, [users, term])

  const filteredProducts = useMemo(() => {
    if (!term) return products
    return products.filter((product) =>
      `${product.name || ''} ${product.sellerId?.name || ''} ${product.category || ''}`
        .toLowerCase()
        .includes(term),
    )
  }, [products, term])

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    const { type, item } = deleteTarget
    setDeletingId(item._id)
    try {
      if (type === 'user') {
        await deleteAdminUser(item._id)
        toast.success('User deleted.')
      } else {
        await deleteAdminProduct(item._id)
        toast.success('Product deleted.')
      }
      setDeleteTarget(null)
      await loadAll()
    } catch {
      // API client already surfaces an error toast.
    } finally {
      setDeletingId('')
    }
  }

  return (
    <div className="min-h-screen bg-[#fafafa] text-black">
      <Navbar />

      <main className="mx-auto max-w-[1170px] px-4 pb-20 pt-10">
        <div className="text-sm text-black/60">
          <Link className="hover:text-black" to="/">
            Home
          </Link>{' '}
          / <span className="text-black">Admin</span>
        </div>

        <h1 className="mt-6 text-3xl font-semibold sm:text-4xl">Admin Dashboard</h1>

        <div className="mt-8">
          <AdminStatsGrid stats={stats} />
        </div>

        {/* Tabs + search */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-2">
            {TABS.map((tab) => (
              <button
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                  activeTab === tab.key
                    ? 'bg-brand text-white'
                    : 'border border-black/15 bg-white text-black hover:border-brand hover:text-brand'
                }`}
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                type="button"
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex w-full items-center gap-3 border border-black/15 bg-white px-4 py-2.5 sm:max-w-[320px]">
            <Search className="h-4 w-4 text-black/50" aria-hidden="true" />
            <input
              aria-label={`Search ${activeTab}`}
              className="w-full bg-transparent text-sm text-black outline-none placeholder:text-black/40"
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder={activeTab === 'users' ? 'Search users...' : 'Search products...'}
              type="text"
              value={searchTerm}
            />
          </div>
        </div>

        <div className="mt-6">
          {isLoading ? (
            <p className="text-sm text-black/50">Loading...</p>
          ) : activeTab === 'users' ? (
            <AdminUsersTable
              deletingId={deletingId}
              onDelete={(item) => setDeleteTarget({ type: 'user', item })}
              users={filteredUsers}
            />
          ) : (
            <AdminProductsTable
              deletingId={deletingId}
              onDelete={(item) => setDeleteTarget({ type: 'product', item })}
              products={filteredProducts}
            />
          )}
        </div>
      </main>

      <Footer />

      <ConfirmDialog
        confirmLabel={deleteTarget?.type === 'user' ? 'Delete User' : 'Delete Product'}
        loading={Boolean(deletingId)}
        message={
          deleteTarget?.type === 'user'
            ? `This permanently removes ${deleteTarget?.item?.name || 'this user'} from the platform.`
            : `This permanently removes ${deleteTarget?.item?.name || 'this product'} from the store.`
        }
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        open={Boolean(deleteTarget)}
        title={deleteTarget?.type === 'user' ? 'Delete user?' : 'Delete product?'}
      />
    </div>
  )
}

export default AdminDashboardPage
