import { Package, ShoppingBag, Users } from 'lucide-react'
import StatCard from './StatCard.jsx'

function AdminStatsGrid({ stats }) {
  const cards = [
    { label: 'Total Users', value: stats?.totalUsers ?? 0, icon: Users },
    { label: 'Total Products', value: stats?.totalProducts ?? 0, icon: Package },
    { label: 'Total Orders', value: stats?.totalOrders ?? 0, icon: ShoppingBag },
  ]

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <StatCard icon={card.icon} key={card.label} label={card.label} value={card.value} />
      ))}
    </div>
  )
}

export default AdminStatsGrid
