import React from 'react'

export const IconCircle: React.FC<{className?: string, children?: React.ReactNode}> = ({ children, className = '' }) => {
  return (
    <div className={`flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-teal-500/10 rounded-lg flex items-center justify-center ${className}`}>
      {children}
    </div>
  )
}
