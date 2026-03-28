import { Link } from 'react-router-dom'
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import SEOHead from '@/components/layout/SEOHead'
import SectionTitle from '@/components/atoms/SectionTitle'
import Badge from '@/components/atoms/Badge'

// Load all markdown files from src/data/blog/
// Each .md file must have frontmatter: id, title, date, category, excerpt, coverImage, readTime
const modules = import.meta.glob('../../data/blog/*.md', { eager: true, query: '?raw', import: 'default' })

function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]+?)\n---/)
  if (!match) return {}
  const lines = match[1].split('\n')
  return lines.reduce((acc, line) => {
    const [key, ...rest] = line.split(':')
    if (key) acc[key.trim()] = rest.join(':').trim().replace(/^["']|["']$/g, '')
    return acc
  }, {})
}

export default function BlogList() {
  const posts = Object.values(modules).map(parseFrontmatter).sort((a, b) => new Date(b.date) - new Date(a.date))

  return (
    <>
      <SEOHead
        title="Blog — Web Tips for Small Businesses"
        description="Practical web tips, SEO advice, and digital marketing insights for small business owners in India."
        url="/blog"
      />
      <div className="pt-24">
        <div className="container-max section-padding">
          <SectionTitle
            eyebrow="Blog"
            title="Web tips for growing businesses"
            subtitle="Practical advice on websites, SEO, and getting more customers online."
          />

          {posts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-white/40 text-lg">Blog posts coming soon. Stay tuned!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Link key={post.id} to={`/blog/${post.id}`} className="card-surface overflow-hidden group hover:border-brand-accent/30 transition-all duration-300 hover:-translate-y-1 flex flex-col">
                  {post.coverImage && (
                    <div className="h-44 overflow-hidden">
                      <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    </div>
                  )}
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="muted">{post.category}</Badge>
                      <span className="text-white/40 text-xs flex items-center gap-1"><Clock size={11} />{post.readTime}</span>
                    </div>
                    <h3 className="font-heading font-bold text-white mb-2 group-hover:text-brand-accent transition-colors">{post.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed flex-1 mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-white/40 text-xs flex items-center gap-1"><Calendar size={11} />{post.date}</span>
                      <span className="text-brand-accent text-sm flex items-center gap-1 font-semibold">Read <ArrowRight size={13} /></span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
