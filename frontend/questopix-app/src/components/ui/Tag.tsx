import React from 'react'

export interface TagProps {
  children?: React.ReactNode
  className?: string
}

export const Tag: React.FC<TagProps> = ({ children, className = '' }) => {
  return <span className={`bg-background-tertiary/50 text-text-secondary text-xs md:text-sm px-2 md:px-3 py-1 rounded ${className}`}>{children}</span>
}
