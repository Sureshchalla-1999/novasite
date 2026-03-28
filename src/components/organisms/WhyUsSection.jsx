import { motion } from 'framer-motion'
import { Clock, Shield, Smartphone, HeadphonesIcon, TrendingUp, BadgeIndianRupee } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import SectionTitle from '@/components/atoms/SectionTitle'

const reasons = [
  {
    icon: Clock,
    title: 'Fast Delivery',
    description: 'Your website ready in 3–14 days, not months. We respect your timeline.',
  },
  {
    icon: Smartphone,
    title: 'Mobile First',
    description: 'Every site we build looks and works perfectly on mobile, tablet, and desktop.',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Transparent Pricing',
    description: "No hidden fees. Fixed packages so you know exactly what you're paying for.",
  },
  {
    icon: TrendingUp,
    title: 'Built to Convert',
    description: 'Every element is designed to turn visitors into paying customers.',
  },
  {
    icon: Shield,
    title: 'Secure & Reliable',
    description: "Fast-loading, secure websites that won't let your business down.",
  },
  {
    icon: HeadphonesIcon,
    title: 'Ongoing Support',
    description: "We don't disappear after launch. Get help whenever you need it.",
  },
]

export default function WhyUsSection() {
  const { ref, inView } = useScrollAnimation()

  return (
    <section>
      <div className="container-max section-padding">
        <SectionTitle
          eyebrow="Why NovaSites"
          title="Why small businesses choose us"
          subtitle="We understand that you need results, not just a pretty website."
        />

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-start gap-4 p-6 card-surface hover:border-brand-accent/30 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-brand-accent/10 flex items-center justify-center shrink-0">
                <Icon size={18} className="text-brand-accent" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-white mb-1">{title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
