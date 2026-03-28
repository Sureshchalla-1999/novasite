import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import Button from '@/components/atoms/Button'

export default function CTABanner({
  title = 'Ready to grow your business online?',
  subtitle = "Let's build something great together. Get a free consultation today.",
  primaryLabel = 'Start Your Project',
  primaryTo = '/contact',
  secondaryLabel = 'View Pricing',
  secondaryTo = '/services',
}) {
  const { ref, inView } = useScrollAnimation()

  return (
    <section className="bg-brand-accent/10 border-y border-brand-accent/20">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="container-max section-padding text-center"
      >
        <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">
          {title}
        </h2>
        <p className="text-white/60 text-lg mb-8 max-w-xl mx-auto">{subtitle}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button to={primaryTo} size="lg">
            {primaryLabel} <ArrowRight size={20} />
          </Button>
          <Button to={secondaryTo} variant="outline" size="lg">
            {secondaryLabel}
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
