import Navigation from '@/sections/Navigation'
import Hero from '@/sections/Hero'
import TrustBar from '@/sections/TrustBar'
import ProblemSection from '@/sections/ProblemSection'
import FeatureSections from '@/sections/FeatureSections'
import HowItWorks from '@/sections/HowItWorks'
import IntegrationsShowcase from '@/sections/IntegrationsShowcase'
import TestimonialCTA from '@/sections/TestimonialCTA'
import Footer from '@/sections/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />
      <Hero />
      <TrustBar />
      <ProblemSection />
      <FeatureSections />
      <HowItWorks />
      <IntegrationsShowcase />
      <TestimonialCTA />
      <Footer />
    </div>
  )
}
