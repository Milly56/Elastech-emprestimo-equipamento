import { Search, X } from 'lucide-react'

export default function SearchInput({ value, onChange, placeholder, className = '' }) {
  return (
    <div className={`relative w-full ${className}`}>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
      />
      <input
        aria-label={placeholder}
        className="min-h-11 w-full rounded-xl border border-line bg-white pl-11 pr-10 text-sm outline-none transition placeholder:text-muted focus:border-primary focus:ring-4 focus:ring-primary/10"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button
          type="button"
          aria-label="Limpar busca"
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-muted hover:bg-page"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
