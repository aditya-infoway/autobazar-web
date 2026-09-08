const variants = {
  primary:
    'bg-gradient-to-r from-primary-blue to-primary-blue-end text-white shadow-lg shadow-primary-blue/25 hover:opacity-95',
  secondary:
    'bg-ink text-white hover:bg-ink/90 shadow-md',
  outline:
    'border-2 border-ink/15 bg-white text-ink hover:bg-slate-50',
  ghost: 'text-primary-blue hover:bg-primary-light/80',
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-[44px] items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
