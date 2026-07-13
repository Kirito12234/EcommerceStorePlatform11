function StatCard({ icon: Icon, label, value }) {
  return (
    <article className="rounded-2xl border border-black/10 bg-white p-6 shadow-soft">
      <div className="flex items-center gap-3">
        {Icon ? (
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        ) : null}
        <p className="text-sm text-black/55">{label}</p>
      </div>
      <p className="mt-4 text-3xl font-semibold">{value}</p>
    </article>
  )
}

export default StatCard
