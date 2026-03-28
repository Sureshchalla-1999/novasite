import SEOHead from '@/components/layout/SEOHead'
import PricingTable from '@/components/organisms/PricingTable'
import ServicesSection from '@/components/organisms/ServicesSection'
import CTABanner from '@/components/organisms/CTABanner'

export default function Services() {
  return (
    <>
      <SEOHead
        title="Services & Pricing"
        description="Website packages for small businesses. Starter ₹5,999 | Growth ₹11,999 | Pro ₹21,999. Includes business websites, landing pages, SEO, and maintenance."
        url="/services"
      />
      <div className="pt-24">
        <ServicesSection />
        <PricingTable />
        <CTABanner
          title="Not sure which package is right for you?"
          subtitle="Chat with us on WhatsApp and we'll help you pick the best plan for your budget."
          primaryLabel="Chat on WhatsApp"
          primaryTo="/contact"
          secondaryLabel="See Our Portfolio"
          secondaryTo="/portfolio"
        />
      </div>
    </>
  )
}
