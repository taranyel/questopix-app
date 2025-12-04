import { Container } from '../../Container'
import { SectionHeader } from '../../SectionHeader'
import { AudienceCard } from './forwhom/AudienceCard'
import { mockAudiences } from 'src/lib/mockData/audiences.ts'
import { STRINGS } from 'src/lib/strings'

export const ForWhomSection = () => {
  return (
    <section className="bg-background-primary py-12 md:py-16 lg:py-20">
      <Container>
        <SectionHeader
          title={STRINGS.forWhom.title}
          subtitle={STRINGS.forWhom.subtitle}
        />

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {mockAudiences.map((audience, index) => (
            <AudienceCard key={index} icon={audience.icon} title={audience.title} description={audience.description} items={audience.items} />
          ))}
        </div>
      </Container>
    </section>
  )
}
