import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PackageCheck, RefreshCw, ShoppingBag, Truck, XCircle } from 'lucide-react'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import { useAuth } from '../hooks/useAuth.jsx'
import { fetchSellerOrders, updateOrderStatus } from '../utils/api.js'
import { formatCurrency, formatDate } from '../utils/formatters.js'

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Processing' },
  { value: 'paid', label: 'Paid' },
  { value: 'shipped', label: 'Shipped' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
]

// The API returns a display label for status; map it back to the raw value.
const labelToValue = {
  Processing: 'pending',
  Paid: 'paid',
  Shipped: 'shipped',
  Delivered: 'delivered',
  Cancelled: 'cancelled',
  pending: 'pending',
  paid: 'paid',
  shipped: 'shipped',
  delivered: 'delivered',
  cancelled: 'cancelled',
}

const statusBadgeClassName = (statusValue) => {
  switch (statusValue) {
    case 'delivered':
      return 'bg-emerald-50 text-emerald-700'
    case 'shipped':
      return 'bg-blue-50 text-blue-700'
    case 'cancelled':
      return 'bg-red-50 text-red-700'
    case 'paid':
      return 'bg-amber-50 text-amber-700'
    default:
      return 'bg-brand-soft text-brand'
  }
}

function ManageOrdersPage() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [updatingId, setUpdatingId] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const loadOrders = useCallback(async () => {
    try {
      const data = await fetchSellerOrders()
      setOrders(Array.isArray(data) ? data : [])
      setError('')
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Unable to load orders.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    let isMounted = true

    const run = async () => {
      try {
        const data = await fetchSellerOrders()
        if (isMounted) {
          setOrders(Array.isArray(data) ? data : [])
          setError('')
        }
      } catch (loadError) {
        if (isMounted) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load orders.')
        }
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }

    run()

    return () => {
      isMounted = false
    }
  }, [])

  const handleRefresh = () => {
    setIsLoading(true)
    setMessage('')
    loadOrders()
  }

  const handleStatusChange = async (orderId, nextStatus) => {
    setUpdatingId(orderId)
    setMessage('')
    setError('')
    try {
      const updated = await updateOrderStatus(orderId, nextStatus)
      setOrders((currentOrders) =>
        currentOrders.map((order) => (order.id === orderId ? { ...order, ...updated } : order)),
      )
      setMessage('Order status updated.')
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : 'Could not update order.')
    } finally {
      setUpdatingId('')
    }
  }

  const stats = useMemo(() => {
    const summary = { total: orders.length, shipped: 0, delivered: 0, revenue: 0 }
    for (const order of orders) {
      const statusValue = labelToValue[order.status] || 'pending'
      if (statusValue === 'shipped') summary.shipped += 1
      if (statusValue === 'delivered') summary.delivered += 1
      if (statusValue !== 'cancelled') summary.revenue += order.total || 0
    }
    return summary
  }, [orders])

  const filteredOrders = useMemo(() => {
    if (statusFilter === 'all') return orders
    return orders.filter((order) => (labelToValue[order.status] || 'pending') === statusFilter)
  }, [orders, statusFilter])

  return (
    <div className="min-h-screen bg-[#fafafa] text-black">
      <Navbar />

      <main className="mx-auto max-w-[1170px] px-4 pb-20 pt-10">
        <div className="text-sm text-black/60">
          <Link className="hover:text-black" to="/">
            Home
          </Link>{' '}
          /{' '}
          <Link className="hover:text-black" to="/dashboard">
            Dashboard
          </Link>{' '}
          / <span className="text-black">Manage Orders</span>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-brand">Order Management</p>
            <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Customer Orders</h1>
            <p className="mt-2 text-sm text-black/60">
              Signed in as {user?.name || 'Seller'} — review orders and update fulfilment status.
            </p>
          </div>
          <button
            className="inline-flex items-center justify-center gap-2 self-start border border-black/15 px-5 py-3 text-sm font-medium transition hover:border-black sm:self-auto"
            disabled={isLoading}
            onClick={handleRefresh}
            type="button"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
            Refresh
          </button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShoppingBag, label: 'Total Orders', value: stats.total },
            { icon: Truck, label: 'Shipped', value: stats.shipped },
            { icon: PackageCheck, label: 'Delivered', value: stats.delivered },
            { icon: null, label: 'Active Revenue', value: formatCurrency(stats.revenue) },
          ].map((card) => (
            <article className="rounded-2xl bg-white p-5 shadow-soft" key={card.label}>
              <div className="flex items-center gap-3">
                {card.icon ? (
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <card.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                ) : null}
                <p className="text-sm text-black/55">{card.label}</p>
              </div>
              <p className="mt-3 text-2xl font-semibold">{card.value}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {[{ value: 'all', label: 'All' }, ...STATUS_OPTIONS].map((option) => (
            <button
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                statusFilter === option.value
                  ? 'border-brand bg-brand text-white'
                  : 'border-black/15 bg-white text-black hover:border-brand hover:text-brand'
              }`}
              key={option.value}
              onClick={() => setStatusFilter(option.value)}
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>

        {message ? (
          <div className="mt-6 border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {message}
          </div>
        ) : null}
        {error ? (
          <div className="mt-6 flex items-center gap-2 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <XCircle className="h-4 w-4" aria-hidden="true" />
            {error}
          </div>
        ) : null}

        {isLoading ? (
          <p className="mt-10 text-sm text-black/50">Loading orders...</p>
        ) : filteredOrders.length ? (
          <div className="mt-8 space-y-5">
            {filteredOrders.map((order) => {
              const statusValue = labelToValue[order.status] || 'pending'
              const customerName = order.userId?.name || order.billingDetails?.fullName || 'Customer'
              const customerEmail = order.userId?.email || ''

              return (
                <article className="rounded-2xl bg-white p-6 shadow-soft" key={order.id}>
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-black/40">
                        #{String(order.id).slice(-8)}
                      </p>
                      <h2 className="mt-2 text-lg font-medium">{customerName}</h2>
                      {customerEmail ? (
                        <p className="text-sm text-black/55">{customerEmail}</p>
                      ) : null}
                      <p className="mt-2 text-sm text-black/60">
                        Placed {formatDate(order.placedAt)} • {order.items?.length || 0} item
                        {(order.items?.length || 0) === 1 ? '' : 's'}
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <span
                        className={`inline-flex w-fit rounded-full px-4 py-2 text-xs font-medium ${statusBadgeClassName(
                          statusValue,
                        )}`}
                      >
                        {order.status}
                      </span>
                      <label className="flex items-center gap-2 text-sm">
                        <span className="text-black/55">Update</span>
                        <select
                          className="border border-black/15 bg-white px-3 py-2 text-sm outline-none transition focus:border-brand disabled:opacity-50"
                          disabled={updatingId === order.id}
                          onChange={(event) => handleStatusChange(order.id, event.target.value)}
                          value={statusValue}
                        >
                          {STATUS_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-2 border-t border-black/10 pt-4">
                    {(order.items || []).map((item, index) => (
                      <div
                        className="flex items-center justify-between gap-4 text-sm"
                        key={`${order.id}-${item.productId || index}`}
                      >
                        <span className="text-black/70">
                          {item.title || item.name} × {item.quantity}
                        </span>
                        <span className="text-black/70">{formatCurrency(item.subtotal)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-4 text-sm">
                    <span className="text-black/60">Order total</span>
                    <span className="font-semibold">{formatCurrency(order.total)}</span>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-black/15 bg-white px-6 py-16 text-center">
            <h2 className="text-2xl font-semibold">No customer orders yet</h2>
            <p className="mt-3 text-sm text-black/60">
              Orders containing your products will appear here for fulfilment.
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default ManageOrdersPage
