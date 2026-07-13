import { LayoutDashboard, Package, Users } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/users', label: 'Manage Users', icon: Users },
  { to: '/admin/products', label: 'Manage Products', icon: Package },
]

const linkClassName = ({ isActive }) =>
  `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-brand-soft text-brand' : 'text-black/70 hover:bg-[#f5f5f5] hover:text-brand'
  }`

function AdminSidebar() {
  return (
    <aside className="space-y-2">
      <h2 className="mb-3 text-base font-semibold text-black">Admin Panel</h2>
      {links.map((link) => (
        <NavLink className={linkClassName} end={link.end} key={link.to} to={link.to}>
          <link.icon className="h-4 w-4" aria-hidden="true" />
          <span>{link.label}</span>
        </NavLink>
      ))}
    </aside>
  )
}

export default AdminSidebar
