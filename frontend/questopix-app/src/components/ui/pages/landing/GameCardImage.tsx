import React from 'react'

export interface GameCardImageProps {
  gradient: string
}

export const GameCardImage: React.FC<GameCardImageProps> = ({ gradient }) => {
  return (
    <div className={`relative h-48 md:h-60 bg-gradient-to-br ${gradient} flex items-center justify-center border-b border-[#334155]`}>
      <div className="text-teal-400/50">
        <img src="/assets/image.svg" alt="image" className="w-12 h-12 md:w-16 md:h-16" />
      </div>
    </div>
  )
}
