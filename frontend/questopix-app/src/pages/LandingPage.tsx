import { HeroSection } from '../components/ui/pages/landing/HeroSection'
import { HowItWorksSection } from '../components/ui/pages/landing/HowItWorksSection'
import { EditorSection } from '../components/ui/pages/landing/EditorSection'
import { ForWhomSection } from '../components/ui/pages/landing/ForWhomSection'
import { GameDiscoverySection } from '../components/ui/pages/landing/GameDiscoverySection'
import { CTASection } from '../components/ui/pages/landing/CTASection'

function LandingPage() {
  return (
    <div className="w-full">
      <HeroSection />
      <HowItWorksSection />
      <EditorSection />
      <ForWhomSection />
      <GameDiscoverySection />
      <CTASection />
    </div>
  )
}

export default LandingPage;