import LandingNavbar from '@/components/layout/LandingNavbar'
import LandingFooter from '@/components/layout/LandingFooter'
import HeroSection from '@/components/landing/HeroSection'
import PartnersSection from '@/components/landing/PartnersSection'
import StatsSection from '@/components/landing/StatsSection'
import FeaturesSection from '@/components/landing/FeaturesSection'
import HowItWorksSection from '@/components/landing/HowItWorksSection'
import DemoSection from '@/components/landing/DemoSection'
import TestimonialsSection from '@/components/landing/TestimonialsSection'
import FaqSection from '@/components/landing/FaqSection'
import CtaSection from '@/components/landing/CtaSection'
import ScrollToTopButton from '@/components/ui/ScrollToTopButton'

export default function Landing() {
    return (
        <div className="min-h-screen bg-hero-bg font-sans text-slate-900 selection:bg-primary-500 selection:text-white">
            <LandingNavbar />

            <main>
                <HeroSection />
                <PartnersSection />
                <StatsSection />
                <FeaturesSection />
                <HowItWorksSection />
                <DemoSection />
                <TestimonialsSection />
                <FaqSection />
                <CtaSection />
            </main>

            <LandingFooter />
            <ScrollToTopButton />
        </div>
    )
}
