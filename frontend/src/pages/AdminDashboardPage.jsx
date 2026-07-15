import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AdminLayout from '../components/AdminLayout.jsx'
import AdminStatsGrid from '../components/AdminStatsGrid.jsx'
import { getAdminStats } from '../api/api.js'

function AdminDashboardPage() {
  const [stats, setStats] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const run = async () => {
      try {
        const data = await getAdminStats()
        if (isMounted) setStats(data)
      } catch {
        if (isMounted) setStats(null)
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }

    run()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <AdminLayout title="Admin Dashboard">
      {isLoading ? (
        <p className="text-sm text-black/50">Loading dashboard...</p>
      ) : (
        <>
          <AdminStatsGrid stats={stats} />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Link
              className="rounded-2xl border border-black/10 bg-white p-6 shadow-soft transition hover:border-brand"
              to="/admin/users"
            >
              <p className="text-sm font-medium text-brand">Manage Users</p>
              <p className="mt-2 text-sm text-black/60">View all accounts and remove users.</p>
            </Link>
            <Link
              className="rounded-2xl border border-black/10 bg-white p-6 shadow-soft transition hover:border-brand"
              to="/admin/products"
            >
              <p className="text-sm font-medium text-brand">Manage Products</p>
              <p className="mt-2 text-sm text-black/60">Review listings and remove products.</p>
            </Link>
          </div>
        </>
      )}
    </AdminLayout>
  )
}

export default AdminDashboardPage
