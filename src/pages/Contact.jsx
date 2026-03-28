import { MessageCircle, Phone, Mail, Clock } from 'lucide-react'
import SEOHead from '@/components/layout/SEOHead'
import SectionTitle from '@/components/atoms/SectionTitle'
import ContactForm from '@/components/organisms/ContactForm'

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '916302703422'
const WHATSAPP_MESSAGE = import.meta.env.VITE_WHATSAPP_MESSAGE || "Hi%20NovaSites%2C%20I'm%20interested%20in%20a%20website"

const contactMethods = [
  {
    icon: MessageCircle,
    label: 'WhatsApp (Fastest)',
    value: 'Chat with us instantly',
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`,
    color: 'text-green-400',
    bg: 'bg-green-400/10 border-green-400/20',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'sureshchalla9876@gmail.com',
    href: 'mailto:sureshchalla9876@gmail.com',
    color: 'text-brand-accent',
    bg: 'bg-brand-accent/10 border-brand-accent/20',
  },
  {
    icon: Clock,
    label: 'Response Time',
    value: 'Within 24 hours',
    href: null,
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10 border-yellow-400/20',
  },
]

export default function Contact() {
  return (
    <>
      <SEOHead
        title="Contact Us"
        description="Get in touch with NovaSites to start your website project. WhatsApp, email, or fill our form. We respond within 24 hours."
        url="/contact"
      />
      <div className="pt-24">
        <div className="container-max section-padding">
          <SectionTitle
            eyebrow="Get In Touch"
            title="Let's start your project"
            subtitle="Fill the form or reach us directly. We'll get back to you within 24 hours."
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
            {/* Left — contact info */}
            <div className="lg:col-span-2 space-y-5">
              <h3 className="font-heading font-bold text-white text-xl">Contact directly</h3>

              {contactMethods.map(({ icon: Icon, label, value, href, color, bg }) => (
                <div key={label} className={`flex items-center gap-4 p-4 rounded-xl border ${bg}`}>
                  <Icon size={20} className={`${color} shrink-0`} />
                  <div>
                    <div className="text-white/50 text-xs">{label}</div>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className={`${color} text-sm font-semibold hover:underline`}>
                        {value}
                      </a>
                    ) : (
                      <div className="text-white text-sm font-semibold">{value}</div>
                    )}
                  </div>
                </div>
              ))}

              <div className="card-surface p-5">
                <div className="font-heading font-semibold text-white mb-2">Our Location</div>
                <p className="text-white/60 text-sm">India — Remote friendly. We serve clients nationwide.</p>
              </div>
            </div>

            {/* Right — form */}
            <div className="lg:col-span-3">
              <ContactForm source="Contact Page" />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
