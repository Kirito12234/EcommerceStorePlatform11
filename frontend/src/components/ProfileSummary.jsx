import { Mail, Phone, ShieldCheck } from 'lucide-react'
import { formatDate } from '../utils/formatters.js'

const roleLabels = {
  buyer: 'Buyer',
  seller: 'Seller',
  admin: 'Admin',
}

function ProfileSummary({ user }) {
  if (!user) return null

  const displayName = user.name || `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim() || 'Your Account'
  const initial = displayName.trim().charAt(0).toUpperCase() || 'U'
  const roleLabel = roleLabels[user.role] || 'Buyer'

  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-soft">
      <div className="flex items-center gap-4">
        {user.avatar ? (
          <img alt={displayName} className="h-16 w-16 rounded-full object-cover" src={user.avatar} />
        ) : (
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-xl font-semibold text-white">
            {initial}
          </span>
        )}

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="truncate text-lg font-semibold text-black">{displayName}</h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {roleLabel}
            </span>
          </div>

          <div className="mt-2 space-y-1 text-sm text-black/60">
            {user.email ? (
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span className="truncate">{user.email}</span>
              </p>
            ) : null}
            {user.phone ? (
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{user.phone}</span>
              </p>
            ) : null}
          </div>

          {user.createdAt ? (
            <p className="mt-2 text-xs text-black/45">Member since {formatDate(user.createdAt)}</p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default ProfileSummary
