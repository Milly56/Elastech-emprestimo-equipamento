import { createElement } from 'react'

const variantes = {
  primary: 'bg-primary text-white hover:bg-primary-dark',
  warning: 'bg-sun text-forest-950 hover:bg-sun-dark',
  secondary: 'border border-line bg-white text-ink hover:bg-page',
  ghost: 'text-muted hover:bg-page hover:text-ink',
  danger: 'bg-red-50 text-red-700 hover:bg-red-100',
}

export default function Button({
  as = 'button',
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  return createElement(
    as,
    {
      className: `inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variantes[variant] ?? variantes.primary} ${className}`,
      ...props,
    },
    children,
  )
}
