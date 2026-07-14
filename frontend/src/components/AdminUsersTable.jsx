import { Trash2 } from 'lucide-react'
import { formatDate } from '../utils/formatters.js'

const roleBadgeClassName = (role) => {
  switch (role) {
    case 'admin':
      return 'bg-brand-soft text-brand'
    case 'seller':
      return 'bg-blue-50 text-blue-700'
    default:
      return 'bg-black/5 text-black/70'
  }
}

function AdminUsersTable({ users = [], deletingId, onDelete }) {
  if (!users.length) {
    return (
      <p className="rounded-2xl border border-dashed border-black/15 bg-white px-6 py-12 text-center text-sm text-black/55">
        No users found.
      </p>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
      <div className="hidden grid-cols-[1.4fr,1.6fr,0.8fr,0.9fr,0.6fr] gap-4 bg-[#fafafa] px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-black/45 md:grid">
        <p>Name</p>
        <p>Email</p>
        <p>Role</p>
        <p>Joined</p>
        <p className="text-right">Action</p>
      </div>

      <div className="divide-y divide-black/10">
        {users.map((user) => (
          <div
            className="grid gap-3 px-6 py-4 md:grid-cols-[1.4fr,1.6fr,0.8fr,0.9fr,0.6fr] md:items-center"
            key={user._id}
          >
            <p className="text-sm font-medium text-black">{user.name}</p>
            <p className="truncate text-sm text-black/60">{user.email}</p>
            <div>
              <span
                className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${roleBadgeClassName(user.role)}`}
              >
                {user.role || 'buyer'}
              </span>
            </div>
            <p className="text-sm text-black/55">{user.createdAt ? formatDate(user.createdAt) : '—'}</p>
            <div className="md:text-right">
              <button
                aria-label={`Delete ${user.name}`}
                className="inline-flex items-center gap-1 border border-brand/30 px-3 py-2 text-xs font-medium text-brand transition hover:bg-brand hover:text-white disabled:opacity-50"
                disabled={deletingId === user._id}
                onClick={() => onDelete?.(user)}
                type="button"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminUsersTable
