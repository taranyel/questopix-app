import React from 'react'

export interface SectionHeaderProps {
  title: string
  subtitle?: string
  center?: boolean
  className?: string
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, center = true, className = '' }) => {
  return (
    <div className={`${center ? 'text-center' : ''} mb-10 md:mb-16 ${className}`}>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4 md:mb-6">{title}</h2>
      {subtitle && <p className="text-base md:text-lg text-text-secondary">{subtitle}</p>}
    </div>
  )
}
