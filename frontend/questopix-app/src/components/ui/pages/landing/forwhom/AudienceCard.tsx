import React from 'react'

type IconComponent = React.ComponentType<{ className?: string }>

export interface AudienceCardProps {
  icon: IconComponent
  title: string
  description: string
  items: string[]
}

export const AudienceCard: React.FC<AudienceCardProps> = ({ icon: Icon, title, description, items }) => {
  return (
    <div className="h-full bg-background-secondary border border-background-tertiary rounded-2xl p-6 md:p-8 hover:border-accent-primary/50 transition-colors flex flex-col">
      <div className="w-12 h-12 md:w-16 md:h-16 bg-teal-500/10 rounded-xl flex items-center justify-center mb-6 md:mb-8">
        <Icon className="w-6 h-6 md:w-8 md:h-8 text-teal-400" />
      </div>

      <h3 className="text-text-primary text-xl md:text-2xl font-bold mb-3 md:mb-4">{title}</h3>

      <p className="text-text-secondary text-sm md:text-base mb-4 md:mb-6 leading-relaxed">{description}</p>

      <ul className="space-y-2 md:space-y-3 mt-auto">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <div className="w-1.5 h-1.5 bg-accent-primary rounded-full mt-2 flex-shrink-0" />
            <span className="text-text-secondary text-xs md:text-sm">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
