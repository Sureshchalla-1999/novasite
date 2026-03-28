import SEOHead from '@/components/layout/SEOHead'
import HeroSection from '@/components/organisms/HeroSection'
import ServicesSection from '@/components/organisms/ServicesSection'
import WhyUsSection from '@/components/organisms/WhyUsSection'
import PortfolioSection from '@/components/organisms/PortfolioSection'
import TestimonialsSection from '@/components/organisms/TestimonialsSection'
import CTABanner from '@/components/organisms/CTABanner'

export default function Home() {
  return (
    <>
      <SEOHead
        title="NovaSites — Modern Websites for Growing Businesses"
        description="We build websites that bring customers to your business. Professional, mobile-ready websites for gyms, salons, clinics and local businesses. Starting at ₹5,999."
        url="/"
      />
      <HeroSection />
      <ServicesSection />
      <WhyUsSection />
      <PortfolioSection preview />
      <TestimonialsSection />
      <CTABanner />
    </>
  )
}
