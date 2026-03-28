import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import SectionTitle from '@/components/atoms/SectionTitle'
import { testimonials } from '@/data/testimonials'

export default function TestimonialsSection() {
  const { ref, inView } = useScrollAnimation()

  return (
    <section className="bg-brand-surface/50">
      <div className="container-max section-padding">
        <SectionTitle
          eyebrow="Client Stories"
          title="What our clients say"
          subtitle="Real feedback from real business owners we've worked with."
        />

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="card-surface p-6 flex flex-col gap-4"
            >
              <Quote size={28} className="text-brand-accent/40" />

              <p className="text-white/80 text-sm leading-relaxed flex-1">"{t.text}"</p>

              <div className="flex items-center gap-1 mb-1">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={13} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-brand-accent flex items-center justify-center font-heading font-bold text-sm text-white shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-heading font-semibold text-white text-sm">{t.name}</div>
                  <div className="text-white/50 text-xs">{t.role}, {t.business}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
