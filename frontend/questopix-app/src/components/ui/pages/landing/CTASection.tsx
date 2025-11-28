import { ArrowRight, Users } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { Container } from '../../Container'
import { SectionHeader } from '../../SectionHeader'
import PathConstants from 'src/routes/PathConstants'

export const CTASection = () => {
  return (
    <section className="bg-gradient-to-r from-accent-primary to-emerald-500 py-12 md:py-16 lg:py-20">
      <Container>
        <div className="text-center max-w-4xl mx-auto">
          <SectionHeader
            title="Začni tvořit svůj svět her už dnes"
            subtitle="Připoj se k tisícům tvůrců a hráčů. Vytvoř první hru během pár minut."
          />

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 md:gap-6">
            <Link to={PathConstants.LOGIN} className={`bg-text-primary hover:bg-gray-100 text-accent-primary px-6 md:px-8 py-3 md:py-4 rounded-lg font-medium transition-colors`}>
              Vytvoř hru zdarma
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="#" className={`inline-flex items-center justify-center gap-3 bg-transparent hover:bg-text-primary/10 text-text-primary px-6 md:px-8 py-3 md:py-4 rounded-lg font-medium border-2 border-text-primary transition-colors`}>
              <Users className="w-5 h-5" />
              Připoj se ke komunitě
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
