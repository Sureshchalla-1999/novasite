import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import { Calendar, Clock, ArrowLeft } from 'lucide-react'
import SEOHead from '@/components/layout/SEOHead'
import CTABanner from '@/components/organisms/CTABanner'
import Badge from '@/components/atoms/Badge'

const modules = import.meta.glob('../../data/blog/*.md', { eager: true, query: '?raw', import: 'default' })

function parsePost(raw) {
  const match = raw.match(/^---\n([\s\S]+?)\n---\n([\s\S]*)$/)
  if (!match) return { frontmatter: {}, content: raw }
  const lines = match[1].split('\n')
  const frontmatter = lines.reduce((acc, line) => {
    const [key, ...rest] = line.split(':')
    if (key) acc[key.trim()] = rest.join(':').trim().replace(/^["']|["']$/g, '')
    return acc
  }, {})
  return { frontmatter, content: match[2].trim() }
}

export default function BlogPost() {
  const { slug } = useParams()
  const raw = Object.values(modules).find((r) => {
    const fm = parsePost(r).frontmatter
    return fm.id === slug
  })

  if (!raw) {
    return (
      <div className="pt-32 container-max section-padding text-center">
        <h1 className="font-heading font-bold text-3xl text-white mb-4">Post not found</h1>
        <Link to="/blog" className="text-brand-accent hover:underline">← Back to Blog</Link>
      </div>
    )
  }

  const { frontmatter, content } = parsePost(raw)

  return (
    <>
      <SEOHead title={frontmatter.title} description={frontmatter.excerpt} url={`/blog/${slug}`} image={frontmatter.coverImage} />
      <div className="pt-24">
        <article className="container-max section-padding max-w-3xl mx-auto">
          <Link to="/blog" className="flex items-center gap-2 text-white/50 hover:text-brand-accent text-sm mb-8 transition-colors">
            <ArrowLeft size={16} /> Back to Blog
          </Link>

          {frontmatter.coverImage && (
            <div className="rounded-2xl overflow-hidden mb-8 aspect-video">
              <img src={frontmatter.coverImage} alt={frontmatter.title} className="w-full h-full object-cover" />
            </div>
          )}

          <div className="flex items-center gap-3 mb-4">
            <Badge variant="muted">{frontmatter.category}</Badge>
            <span className="text-white/40 text-xs flex items-center gap-1"><Calendar size={11} /> {frontmatter.date}</span>
            <span className="text-white/40 text-xs flex items-center gap-1"><Clock size={11} /> {frontmatter.readTime}</span>
          </div>

          <h1 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">{frontmatter.title}</h1>
          <p className="text-white/60 text-lg border-l-4 border-brand-accent pl-4 mb-10">{frontmatter.excerpt}</p>

          <div className="prose prose-invert prose-lg max-w-none
            prose-headings:font-heading prose-headings:font-bold prose-headings:text-white
            prose-p:text-white/70 prose-p:leading-relaxed
            prose-a:text-brand-accent prose-a:no-underline hover:prose-a:underline
            prose-strong:text-white
            prose-code:text-brand-accent prose-code:bg-brand-surface prose-code:px-1.5 prose-code:rounded
            prose-blockquote:border-brand-accent prose-blockquote:text-white/60
            prose-li:text-white/70
          ">
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        </article>

        <CTABanner
          title="Ready to get your business online?"
          subtitle="Let NovaSites build you a website that actually works."
        />
      </div>
    </>
  )
}
