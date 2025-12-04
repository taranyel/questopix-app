import React from 'react'
import { Star } from 'lucide-react'

export interface HeroBadgeProps {
  children?: React.ReactNode
}

export const HeroBadge: React.FC<HeroBadgeProps> = ({ children }) => {
  return (
    <div className="inline-flex items-center gap-2 bg-background-tertiary/30 rounded-full px-3 md:px-4 py-2 mb-4 md:mb-6 border border-background-tertiary">
      <Star className="w-4 h-4 text-accent-primary fill-accent-primary" />
      <span className="text-xs md:text-sm text-text-secondary">{children}</span>
    </div>
  )
}
