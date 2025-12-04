import React from 'react'

type IconComponent = React.ComponentType<{ className?: string }>

export interface StepCardProps {
  icon: IconComponent
  step: string
  title: string
  description: string
  tags: string[]
}

export const StepCard: React.FC<StepCardProps> = ({ icon: Icon, step, title, description, tags }) => {
  return (
    <div className="relative bg-background-secondary border border-background-tertiary rounded-2xl p-6 md:p-8 hover:border-accent-primary/50 transition-colors">
      <div className="w-12 h-12 md:w-16 md:h-16 bg-teal-500/10 rounded-xl flex items-center justify-center mb-6 md:mb-8">
        <Icon className="w-6 h-6 md:w-8 md:h-8 text-teal-400" />
      </div>

      <div className="text-teal-400 text-xs md:text-sm font-semibold mb-2">{step}</div>

      <h3 className="text-text-primary text-xl md:text-2xl font-bold mb-3 md:mb-4">{title}</h3>

      <p className="text-text-secondary text-sm md:text-base mb-4 md:mb-6 leading-relaxed [word-break:keep-all]">{description}</p>

      <div className="flex flex-wrap gap-2">
        {tags.map((t, i) => (
          <span key={i} className="bg-background-tertiary/50 text-text-secondary text-xs md:text-sm px-2 md:px-3 py-1 rounded">{t}</span>
        ))}
      </div>
    </div>
  )
}
