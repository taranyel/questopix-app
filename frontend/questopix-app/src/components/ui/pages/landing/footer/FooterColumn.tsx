import React from 'react'

export interface FooterColumnProps {
  title: string
  children?: React.ReactNode
}

export const FooterColumn: React.FC<FooterColumnProps> = ({ title, children }) => {
  return (
    <div>
      <h4 className="text-white font-semibold mb-4 md:mb-5">{title}</h4>
      <div>{children}</div>
    </div>
  )
}
