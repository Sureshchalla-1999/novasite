import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import SectionTitle from '@/components/atoms/SectionTitle'
import Badge from '@/components/atoms/Badge'
import { services } from '@/data/services'

const colorMap = {
  blue:   'text-blue-400 bg-blue-400/10',
  purple: 'text-purple-400 bg-purple-400/10',
  green:  'text-green-400 bg-green-400/10',
  orange: 'text-orange-400 bg-orange-400/10',
}

export default function ServicesSection() {
  const { ref, inView } = useScrollAnimation()

  return (
    <section className="bg-brand-surface/50">
      <div className="container-max section-padding">
        <SectionTitle
          eyebrow="What We Do"
          title="Services built for small businesses"
          subtitle="Everything your business needs to get online and start attracting customers."
        />

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-surface p-6 hover:border-brand-accent/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${colorMap[service.color]}`}>
                  <Icon size={22} />
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-heading font-semibold text-white text-lg">{service.title}</h3>
                  {service.badge && <Badge variant="accent">{service.badge}</Badge>}
                </div>

                <p className="text-white/60 text-sm leading-relaxed mb-5">{service.description}</p>

                <ul className="space-y-2">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-white/70 text-sm">
                      <CheckCircle2 size={14} className="text-brand-accent shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
