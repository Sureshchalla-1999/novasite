import { motion } from 'framer-motion'
import { ArrowRight, Star } from 'lucide-react'
import Button from '@/components/atoms/Button'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0 },
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-brand-dark">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-800/20 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-5" />
      </div>

      <div className="container-max section-padding relative pt-24 pb-16 md:pt-32 md:pb-24 w-full">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.15 } } }}
        >
          {/* Trust badge */}
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-2 mb-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="text-white/60 text-sm font-body">Trusted by 50+ small businesses</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight text-white mb-6"
          >
            We build websites that{' '}
            <span className="gradient-text">bring customers</span>{' '}
            to your business
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-body leading-relaxed"
          >
            Professional, mobile-ready websites for gyms, salons, clinics and local businesses.
            Starting at just <span className="text-brand-accent font-semibold">₹5,999</span>.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button to="/contact" size="lg">
              Get Your Website
              <ArrowRight size={20} />
            </Button>
            <Button to="/portfolio" variant="outline" size="lg">
              See Our Work
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto"
          >
            {[
              { value: '50+', label: 'Projects Delivered' },
              { value: '3 Days', label: 'Avg. Delivery' },
              { value: '100%', label: 'Client Satisfaction' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="font-heading font-bold text-2xl md:text-3xl text-brand-accent">{value}</div>
                <div className="text-white/50 text-xs mt-1 font-body">{label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
