import { Link } from 'react-router-dom'
import { Zap, Phone, Mail, MapPin, Instagram, Twitter, Linkedin } from 'lucide-react'

const quickLinks = [
  { label: 'Home',      to: '/' },
  { label: 'Services',  to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About',     to: '/about' },
  { label: 'Blog',      to: '/blog' },
  { label: 'Contact',   to: '/contact' },
]

const services = [
  'Business Websites',
  'Landing Pages',
  'Basic SEO Setup',
  'Website Maintenance',
]

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '919999999999'

export default function Footer() {
  return (
    <footer className="bg-brand-surface border-t border-white/10">
      <div className="container-max section-padding !py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-accent rounded-lg flex items-center justify-center">
                <Zap size={18} className="text-white" fill="white" />
              </div>
              <span className="font-heading font-bold text-xl text-white">
                Nova<span className="text-brand-accent">Sites</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Modern websites for growing businesses. We help small businesses get online and attract more customers.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-brand-accent transition-all duration-200">
                <Instagram size={16} />
              </a>
              <a href="#" aria-label="Twitter / X" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-brand-accent transition-all duration-200">
                <Twitter size={16} />
              </a>
              <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-brand-accent transition-all duration-200">
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="text-white/60 hover:text-brand-accent text-sm transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-5">Services</h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <Link to="/services" className="text-white/60 hover:text-brand-accent text-sm transition-colors duration-200">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-5">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/60 hover:text-green-400 text-sm transition-colors duration-200"
                >
                  <Phone size={15} className="shrink-0" />
                  WhatsApp Us
                </a>
              </li>
              <li>
                <a
                  href="mailto:sureshchalla9876@gmail.com"
                  className="flex items-center gap-3 text-white/60 hover:text-brand-accent text-sm transition-colors duration-200"
                >
                  <Mail size={15} className="shrink-0" />
                  sureshchalla9876@gmail.com
                </a>
              </li>
              <li>
                <span className="flex items-start gap-3 text-white/60 text-sm">
                  <MapPin size={15} className="shrink-0 mt-0.5" />
                  India (Remote — serving nationwide)
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-max section-padding !py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} NovaSites. All rights reserved.
          </p>
          <p className="text-white/40 text-sm">
            Built with ❤️ for growing businesses
          </p>
        </div>
      </div>
    </footer>
  )
}
