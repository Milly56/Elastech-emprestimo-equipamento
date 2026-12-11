export default function Logo({ light = false, compact = false }) {
  return (
    <span className={`inline-flex items-center gap-3 ${light ? 'text-white' : 'text-forest-950'}`}>
      <svg
        aria-hidden="true"
        className="h-10 w-10 shrink-0"
        viewBox="0 0 48 48"
        fill="none"
      >
        <path
          d="M11 16.5 24 9l13 7.5v15L24 39l-13-7.5v-15Z"
          stroke="currentColor"
          strokeWidth="2.7"
          strokeLinejoin="round"
        />
        <path d="M11.5 17 24 24l12.5-7" stroke="currentColor" strokeWidth="2.7" />
        <path d="M24 24v14" stroke="currentColor" strokeWidth="2.7" />
        <path
          d="M17 13.2 30 20.7"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M34.5 28.5a11 11 0 0 1-17.8 5.2M13.5 19.5a11 11 0 0 1 17.8-5.2"
          stroke="var(--color-sun)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path d="m31.2 10.8.7 4.5-4.5-.7M16.8 37.2l-.7-4.5 4.5.7" fill="var(--color-sun)" />
      </svg>
      {!compact && <span className="text-xl font-extrabold tracking-tight">EquipGest</span>}
    </span>
  )
}
