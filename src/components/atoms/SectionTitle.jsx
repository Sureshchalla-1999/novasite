export default function SectionTitle({ eyebrow, title, subtitle, center = true, light = false }) {
  return (
    <div className={`mb-12 md:mb-16 ${center ? 'text-center' : ''}`}>
      {eyebrow && (
        <span className="inline-block text-brand-accent font-heading font-semibold text-sm uppercase tracking-widest mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className={`font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight mb-4 ${light ? 'text-brand-dark' : 'text-white'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg max-w-2xl ${center ? 'mx-auto' : ''} ${light ? 'text-brand-muted' : 'text-white/60'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
