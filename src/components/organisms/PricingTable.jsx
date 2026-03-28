import { motion } from 'framer-motion'
import { CheckCircle2, XCircle } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import SectionTitle from '@/components/atoms/SectionTitle'
import Badge from '@/components/atoms/Badge'
import Button from '@/components/atoms/Button'
import { packages } from '@/data/pricing'

export default function PricingTable() {
  const { ref, inView } = useScrollAnimation()

  return (
    <section>
      <div className="container-max section-padding">
        <SectionTitle
          eyebrow="Pricing"
          title="Simple, transparent pricing"
          subtitle="No hidden fees. Pick the package that fits your business."
        />

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`card-surface p-6 flex flex-col gap-5 relative ${
                pkg.highlight
                  ? 'border-brand-accent/50 ring-2 ring-brand-accent/30 scale-105'
                  : ''
              }`}
            >
              {pkg.badge && (
                <Badge variant="popular" className="absolute -top-3 left-1/2 -translate-x-1/2">
                  {pkg.badge}
                </Badge>
              )}

              <div>
                <h3 className="font-heading font-bold text-white text-xl mb-1">{pkg.name}</h3>
                <p className="text-white/50 text-sm">{pkg.tagline}</p>
              </div>

              <div className="flex items-end gap-1">
                <span className="font-heading font-extrabold text-4xl text-white">
                  {pkg.currency}{pkg.price.toLocaleString('en-IN')}
                </span>
                <span className="text-white/50 text-sm mb-1">/ project</span>
              </div>

              <div className="text-xs text-brand-accent font-semibold">
                ⚡ {pkg.delivery} delivery
              </div>

              <Button
                to="/contact"
                variant={pkg.highlight ? 'primary' : 'outline'}
                size="md"
                className="w-full"
              >
                {pkg.cta}
              </Button>

              <div className="space-y-3 pt-2 border-t border-white/10">
                {pkg.features.map((f) => (
                  <div key={f} className="flex items-start gap-2 text-white/80 text-sm">
                    <CheckCircle2 size={16} className="text-green-400 shrink-0 mt-0.5" />
                    {f}
                  </div>
                ))}
                {pkg.notIncluded.map((f) => (
                  <div key={f} className="flex items-start gap-2 text-white/30 text-sm line-through">
                    <XCircle size={16} className="text-white/20 shrink-0 mt-0.5" />
                    {f}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
