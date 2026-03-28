import { motion } from 'framer-motion'
import { TrendingUp, CheckCircle2 } from 'lucide-react'
import SEOHead from '@/components/layout/SEOHead'
import SectionTitle from '@/components/atoms/SectionTitle'
import Badge from '@/components/atoms/Badge'
import CTABanner from '@/components/organisms/CTABanner'
import { projects } from '@/data/portfolio'

export default function Portfolio() {
  return (
    <>
      <SEOHead
        title="Portfolio"
        description="See websites we've built for gyms, salons, clinics and local businesses across India. Real results, real businesses."
        url="/portfolio"
      />
      <div className="pt-24">
        <div className="container-max section-padding">
          <SectionTitle
            eyebrow="Our Work"
            title="Websites built for real businesses"
            subtitle="Each project is designed with one goal: bring more customers to your door."
          />

          <div className="space-y-24">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                id={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${i % 2 !== 0 ? 'lg:grid-flow-col-dense' : ''}`}
              >
                {/* Image */}
                <div className={`${i % 2 !== 0 ? 'lg:col-start-2' : ''}`}>
                  <div className="relative rounded-2xl overflow-hidden aspect-video shadow-2xl">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      width={800}
                      height={450}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                </div>

                {/* Content */}
                <div className={`${i % 2 !== 0 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <Badge variant="accent" className="mb-4">{project.category}</Badge>
                  <h2 className="font-heading font-bold text-3xl text-white mb-3">{project.name}</h2>
                  <p className="text-white/60 leading-relaxed mb-6">{project.description}</p>

                  <ul className="space-y-2 mb-6">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-white/80 text-sm">
                        <CheckCircle2 size={15} className="text-brand-accent shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* Result */}
                  <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-brand-accent/10 border border-brand-accent/20">
                    <TrendingUp size={20} className="text-brand-accent" />
                    <div>
                      <div className="font-heading font-bold text-brand-accent">{project.result}</div>
                      <div className="text-white/50 text-xs">{project.resultDetail}</div>
                    </div>
                  </div>

                  {/* Map */}
                  <div className="mt-6 rounded-xl overflow-hidden border border-white/10">
                    <iframe
                      src={project.mapEmbedUrl}
                      width="100%"
                      height="200"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Map for ${project.name}`}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <CTABanner
          title="Want a website like these?"
          subtitle="We can build something just as great for your business."
        />
      </div>
    </>
  )
}
