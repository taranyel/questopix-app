import { ArrowRight } from 'lucide-react'
import { Container } from '../../Container'
import { SectionHeader } from '../../SectionHeader'
import { StepCard } from './how/StepCard'
import { mockSteps } from 'src/lib/mockData/steps.ts'

export const HowItWorksSection = () => {
  return (
    <section className="bg-background-primary py-12 md:py-16 lg:py-20">
      <Container>
        <SectionHeader title="Jak to funguje" subtitle="Vytvoř vlastní GPS hru ve třech jednoduchých krocích" />

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-12">
          {mockSteps.map((step, index) => (
            <StepCard key={index} icon={step.icon} step={step.step} title={step.title} description={step.description} tags={step.tags} />
          ))}
        </div>

        {/* Learn More Link */}
        <div className="text-center">
          <a href="/editor" className="inline-flex items-center gap-2 text-accent-primary hover:text-accent-secondary font-medium transition-colors">
            Zjistit víc o editoru
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </Container>
    </section>
  )
}
