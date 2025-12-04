import { ArrowRight, Users } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { Container } from '../../Container'
import PathConstants from 'src/routes/PathConstants'
import { STRINGS } from 'src/lib/strings'

export const CTASection = () => {
  return (
    <section className="bg-gradient-to-r from-accent-primary to-emerald-500 py-12 md:py-16 lg:py-20">
      <Container>
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-10 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4 md:mb-6">
              {STRINGS.cta.title}
            </h2>
            <p className="text-base md:text-lg text-white">
              {STRINGS.cta.subtitle}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 md:gap-6">
            <Link to={PathConstants.LOGIN} className="inline-flex items-center justify-center gap-3 bg-text-primary hover:bg-gray-100 text-accent-primary px-6 md:px-8 py-3 md:py-4 rounded-lg font-medium transition-colors">
              {STRINGS.cta.buttons.primary}
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="#" className="inline-flex items-center justify-center gap-3 bg-transparent hover:bg-text-primary/10 text-text-primary px-6 md:px-8 py-3 md:py-4 rounded-lg font-medium border-2 border-text-primary transition-colors">
              <Users className="w-5 h-5" />
              {STRINGS.cta.buttons.secondary}
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
