import React from 'react'

export interface ListBulletProps {
  children?: React.ReactNode
  className?: string
}

export const ListBullet: React.FC<ListBulletProps> = ({ children, className = '' }) => {
  return (
    <li className={`flex items-start gap-2 ${className}`}>
      <div className="w-1.5 h-1.5 bg-teal-400 rounded-full mt-2 flex-shrink-0" />
      <span className="text-text-secondary text-xs md:text-sm">{children}</span>
    </li>
  )
}
