import React from 'react'

export interface GameCardImageProps {
  gradient: string
  imageSrc?: string | null
  title?: string
}

export const GameCardImage: React.FC<GameCardImageProps> = ({ gradient, imageSrc, title }) => {
  if (imageSrc) {
    return (
      <div className="relative h-44 md:h-52 bg-background-tertiary flex items-center justify-center border-b border-[#334155] overflow-hidden">
        <img src={imageSrc} alt={title ?? ''} className="h-full w-full object-cover" />
      </div>
    )
  }

  return (
    <div className={`relative h-44 md:h-52 bg-gradient-to-br ${gradient} flex items-center justify-center border-b border-[#334155]`}>
      <div className="text-teal-400/50">
        <img src="/assets/image.svg" alt="image" className="w-12 h-12 md:w-16 md:h-16" />
      </div>
    </div>
  )
}
