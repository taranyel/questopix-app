import React from 'react'

export interface CardProps {
  className?: string
  children: React.ReactNode
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-background-secondary border border-background-tertiary rounded-2xl overflow-hidden hover:border-accent-primary/50 transition-colors cursor-pointer ${className}`}>
      {children}
    </div>
  )
}
