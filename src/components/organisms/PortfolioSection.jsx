import { motion } from 'framer-motion'
import { ArrowRight, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import SectionTitle from '@/components/atoms/SectionTitle'
import Badge from '@/components/atoms/Badge'
import Button from '@/components/atoms/Button'
import { projects } from '@/data/portfolio'

export default function PortfolioSection({ preview = false }) {
  const { ref, inView } = useScrollAnimation()
  const displayed = preview ? projects.slice(0, 3) : projects

  return (
    <section>
      <div className="container-max section-padding">
        <SectionTitle
          eyebrow="Our Work"
          title="Projects we're proud of"
          subtitle="Real websites built for real businesses. See what we can do for you."
        />

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayed.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="card-surface overflow-hidden group hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  width={800}
                  height={400}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent" />
                <Badge variant="accent" className="absolute top-3 left-3">{project.category}</Badge>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-heading font-bold text-white text-lg mb-1">{project.name}</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-4">{project.description}</p>

                {/* Result */}
                <div className="flex items-center gap-2 p-3 rounded-lg bg-brand-accent/10 border border-brand-accent/20 mb-4">
                  <TrendingUp size={16} className="text-brand-accent shrink-0" />
                  <div>
                    <span className="text-brand-accent font-heading font-bold text-sm">{project.result}</span>
                    <span className="text-white/50 text-xs block">{project.resultDetail}</span>
                  </div>
                </div>

                <Link
                  to={`/portfolio#${project.id}`}
                  className="flex items-center gap-1 text-brand-accent text-sm font-semibold hover:gap-2 transition-all duration-200"
                >
                  View details <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {preview && (
          <div className="text-center mt-10">
            <Button to="/portfolio" variant="outline" size="lg">
              View All Projects <ArrowRight size={18} />
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
