import { motion } from 'framer-motion'
import { Target, Heart, Rocket, CheckCircle2 } from 'lucide-react'
import SEOHead from '@/components/layout/SEOHead'
import SectionTitle from '@/components/atoms/SectionTitle'
import CTABanner from '@/components/organisms/CTABanner'

const trustPoints = [
  'We understand small business challenges',
  'Fixed pricing — no hidden surprises',
  'Fast delivery without cutting corners',
  'We stay with you after launch',
  'Mobile-first design every time',
  'Results-focused, not just pretty designs',
]

export default function About() {
  return (
    <>
      <SEOHead
        title="About Us"
        description="NovaSites is a web development agency focused on helping small businesses grow online. Learn our story, mission, and why businesses trust us."
        url="/about"
      />
      <div className="pt-24">
        <div className="container-max section-padding">
          <SectionTitle
            eyebrow="Our Story"
            title="We built NovaSites for businesses like yours"
            subtitle="We saw too many small business owners getting overcharged for websites that didn't deliver results. We decided to change that."
          />

          {/* Story */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20"
          >
            <div className="space-y-5 text-white/70 leading-relaxed">
              <p>
                NovaSites was founded with one simple belief: <strong className="text-white">every small business deserves a professional online presence</strong> — without the agency price tag.
              </p>
              <p>
                We've worked with gym owners, salon founders, doctors, and local shop owners. We know that you don't just want a "pretty website" — you want something that actually brings in customers and phone calls.
              </p>
              <p>
                That's why every website we build is built around conversion: clear calls to action, fast loading, mobile-first design, and lead forms that actually work.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Rocket, title: 'Fast Delivery', desc: 'Websites in 3–14 days' },
                { icon: Target, title: 'Conversion Focus', desc: 'Built to get you leads' },
                { icon: Heart, title: 'Small Biz First', desc: 'We get your challenges' },
                { icon: CheckCircle2, title: 'Quality Promise', desc: 'Satisfaction guaranteed' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="card-surface p-5">
                  <Icon size={24} className="text-brand-accent mb-3" />
                  <div className="font-heading font-semibold text-white text-sm">{title}</div>
                  <div className="text-white/50 text-xs mt-1">{desc}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card-surface p-8 md:p-12 text-center mb-16"
          >
            <span className="text-brand-accent font-heading font-semibold text-sm uppercase tracking-widest">Our Mission</span>
            <blockquote className="font-heading font-bold text-2xl md:text-3xl text-white mt-4 max-w-3xl mx-auto leading-snug">
              "To give every small business owner the same powerful online presence that big companies have — at a price that makes sense."
            </blockquote>
          </motion.div>

          {/* Trust Points */}
          <div>
            <h3 className="font-heading font-bold text-2xl text-white text-center mb-8">Why businesses trust NovaSites</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {trustPoints.map((point) => (
                <div key={point} className="flex items-center gap-3 text-white/80 text-sm">
                  <CheckCircle2 size={18} className="text-brand-accent shrink-0" />
                  {point}
                </div>
              ))}
            </div>
          </div>
        </div>

        <CTABanner
          title="Let's build something great together"
          subtitle="Join 50+ businesses that trusted NovaSites to get them online."
        />
      </div>
    </>
  )
}
