import { Card } from '../../Card'
import { GameCardImage } from './GameCardImage'
import { GameCardContent } from './GameCardContent'

export interface GameCardProps {
  category: string
  title: string
  plays: string
  rating: string
  gradient: string
}

export const GameCard = ({ category, title, plays, rating, gradient }: GameCardProps) => {
  return (
    <Card className="cursor-pointer">
      <GameCardImage gradient={gradient} />
      <GameCardContent category={category} title={title} plays={plays} rating={rating} />
    </Card>
  )
}
