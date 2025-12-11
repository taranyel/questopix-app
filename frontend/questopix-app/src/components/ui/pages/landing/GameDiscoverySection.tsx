import { ArrowRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { GameCard } from './GameCard'
import { Container } from '../../Container'
import { SectionHeader } from '../../SectionHeader'
import PathConstants from 'src/routes/PathConstants'
import { mockGames } from 'src/lib/mockData/games.ts'
import { STRINGS } from 'src/lib/strings'

export const GameDiscoverySection = () => {
  return (
    <section className="bg-background-primary py-12 md:py-16 lg:py-20">
      <Container>
        <SectionHeader title={STRINGS.games.title} subtitle={STRINGS.games.subtitle} />

        {/* Game Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-12">
          {mockGames.map((game, index) => (
            <GameCard
              key={index}
              title={game.title}
              subtitle={game.subtitle}
              durationMinutes={game.durationMinutes}
              mentalDifficulty={game.mentalDifficulty}
              gradient={game.gradient}
              imageSrc={game.image}
            />
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center">
          <Link to={PathConstants.MARKETPLACE} className="inline-flex items-center gap-3 bg-transparent hover:bg-accent-primary/10 text-accent-primary px-6 md:px-10 py-3 md:py-5 rounded-lg font-medium border border-accent-primary transition-colors">
            {STRINGS.games.cta}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </Container>
    </section>
  )
}
