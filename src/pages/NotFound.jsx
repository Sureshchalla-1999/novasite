import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import SEOHead from '@/components/layout/SEOHead'

export default function NotFound() {
  return (
    <>
      <SEOHead title="Page Not Found" description="This page doesn't exist." />
      <div className="min-h-screen flex items-center justify-center text-center section-padding">
        <div>
          <div className="font-heading font-extrabold text-8xl text-brand-accent/30 mb-4">404</div>
          <h1 className="font-heading font-bold text-3xl text-white mb-3">Page not found</h1>
          <p className="text-white/60 mb-8">The page you're looking for doesn't exist or was moved.</p>
          <Link to="/" className="inline-flex items-center gap-2 bg-brand-accent hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-heading font-semibold transition-colors">
            <Home size={18} /> Back to Home
          </Link>
        </div>
      </div>
    </>
  )
}
