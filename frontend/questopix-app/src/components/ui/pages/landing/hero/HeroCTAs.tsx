import React from 'react'
import { ArrowRight, Compass } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import PathConstants from 'src/routes/PathConstants'
import { STRINGS } from 'src/lib/strings'

export const HeroCTAs: React.FC = () => {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4 md:gap-6">
      <Link to={PathConstants.LOGIN} className="inline-flex items-center justify-center gap-3 bg-accent-primary hover:bg-accent-secondary text-text-primary px-6 md:px-8 py-3 md:py-4 rounded-lg font-medium transition-colors">
        {STRINGS.hero.cta.primary}
        <ArrowRight className="w-5 h-5" />
      </Link>
      <Link to={PathConstants.MARKETPLACE} className="inline-flex items-center justify-center gap-3 bg-transparent hover:bg-background-tertiary/30 text-text-primary px-6 md:px-8 py-3 md:py-4 rounded-lg font-medium border border-background-tertiary transition-colors">
        <Compass className="w-5 h-5" />
        {STRINGS.hero.cta.secondary}
      </Link>
    </div>
  )
}
