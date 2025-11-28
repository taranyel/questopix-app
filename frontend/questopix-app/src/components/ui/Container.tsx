import React from 'react'

export interface ContainerProps {
  className?: string
  children: React.ReactNode
}

export const Container: React.FC<ContainerProps> = ({ children, className = '' }) => {
  return <div className={`container mx-auto px-4 md:px-8 lg:px-20 ${className}`}>{children}</div>
}
