import React from 'react'

export const primaryClass =
  'inline-flex items-center justify-center gap-3 bg-teal-500 hover:bg-teal-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg font-medium transition-colors'

export const ghostClass =
  'inline-flex items-center justify-center gap-3 bg-transparent hover:bg-[#334155]/30 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg font-medium border border-[#334155] transition-colors'

export interface PrimaryButtonProps {
  className?: string
  children: React.ReactNode
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({ children, className = '' }) => {
  return <button className={`${primaryClass} ${className}`}>{children}</button>
}

export interface GhostButtonProps {
  className?: string
  children: React.ReactNode
}

export const GhostButton: React.FC<GhostButtonProps> = ({ children, className = '' }) => {
  return <button className={`${ghostClass} ${className}`}>{children}</button>
}
