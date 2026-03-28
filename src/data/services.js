import { Globe, Zap, Search, Wrench } from 'lucide-react'

export const services = [
  {
    id: 'business-websites',
    icon: Globe,
    title: 'Business Websites',
    description: '3–7 page websites built to convert visitors into customers. Mobile responsive, fast, and professional.',
    features: ['3–7 pages', 'Mobile responsive', 'Contact/lead forms', 'Custom design'],
    color: 'blue',
  },
  {
    id: 'landing-pages',
    icon: Zap,
    title: 'Landing Pages',
    description: 'Single-page high-conversion designs built for ads and promotions. Every element is optimized to get leads.',
    features: ['Single page', 'High-conversion layout', 'Ad-ready design', 'Fast delivery'],
    color: 'purple',
  },
  {
    id: 'seo-setup',
    icon: Search,
    title: 'Basic SEO Setup',
    description: 'Get found on Google. We set up meta tags, optimize page speed, and submit your site to Google indexing.',
    features: ['Meta tags setup', 'Page speed optimization', 'Google indexing', 'Sitemap generation'],
    color: 'green',
  },
  {
    id: 'maintenance',
    icon: Wrench,
    title: 'Website Maintenance',
    description: 'Keep your website fresh, secure, and running smoothly. Monthly updates, bug fixes, and hosting support.',
    features: ['Monthly updates', 'Bug fixes', 'Hosting support', 'Priority response'],
    color: 'orange',
    badge: 'Recurring',
  },
]
