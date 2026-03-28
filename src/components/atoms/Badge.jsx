const variants = {
  accent:  'bg-brand-accent/20 text-brand-accent border border-brand-accent/30',
  green:   'bg-green-500/20 text-green-400 border border-green-500/30',
  red:     'bg-red-500/20 text-red-400 border border-red-500/30',
  muted:   'bg-white/10 text-brand-muted border border-white/10',
  popular: 'bg-brand-accent text-white',
}

export default function Badge({ children, variant = 'accent', className = '' }) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-heading font-semibold uppercase tracking-wide ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
