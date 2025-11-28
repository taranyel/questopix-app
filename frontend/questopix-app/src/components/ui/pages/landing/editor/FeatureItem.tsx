import React from 'react'

type IconComponent = React.ComponentType<{ className?: string }>

export interface FeatureItemProps {
  icon: IconComponent
  title: string
  description: string
}

export const FeatureItem: React.FC<FeatureItemProps> = ({ icon: Icon, title, description }) => {
  return (
    <div className="flex gap-3 md:gap-4">
      <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-accent-primary/10 rounded-lg flex items-center justify-center">
        {Icon ? <Icon className="w-5 h-5 md:w-6 md:h-6 text-accent-primary" /> : null}
      </div>

      <div>
        <h3 className="text-text-primary text-lg md:text-xl font-bold mb-1 md:mb-2">{title}</h3>
        <p className="text-text-secondary text-sm md:text-base leading-relaxed">{description}</p>
      </div>
    </div>
  )
}
