export default function StatCard({ label, value, icon: Icon, detail }) {
  return (
    <article className="rounded-2xl border border-line bg-white p-5 shadow-card sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted">{label}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-ink">{value}</p>
          {detail && <p className="mt-2 text-xs text-muted">{detail}</p>}
        </div>
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-success-bg text-primary">
          <Icon size={22} aria-hidden="true" />
        </span>
      </div>
    </article>
  )
}
