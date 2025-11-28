import React from 'react'
import { Star, Users as UsersIcon } from 'lucide-react'
import { Tag } from '../../Tag'

export interface GameCardContentProps {
  category: string
  title: string
  plays: string
  rating: string
}

export const GameCardContent: React.FC<GameCardContentProps> = ({ category, title, plays, rating }) => {
  return (
    <div className="p-5 md:p-6">
      <div className="flex items-center justify-between mb-3 md:mb-4">
        <Tag>{category}</Tag>
        <div className="flex items-center gap-1">
          <Star className="w-3.5 h-3.5 md:w-4 md:h-4 text-yellow-400 fill-yellow-400" />
          <span className="text-text-primary text-xs md:text-sm font-medium">{rating}</span>
        </div>
      </div>

      <h3 className="text-text-primary text-lg md:text-xl font-bold mb-2 md:mb-3">{title}</h3>

      <div className="flex items-center gap-2 text-text-secondary text-xs md:text-sm">
        <UsersIcon className="w-3.5 h-3.5 md:w-4 md:h-4" />
        <span>{plays}</span>
      </div>
    </div>
  )
}
