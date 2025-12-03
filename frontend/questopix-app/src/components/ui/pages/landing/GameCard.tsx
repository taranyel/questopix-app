import type { ReactNode } from "react";
import { Card } from "../../Card";
import { GameCardImage } from "./GameCardImage";
import { GameCardContent } from "./GameCardContent";

export interface GameCardProps {
  title: string;
  durationMinutes?: number | string | null;
  mentalDifficulty?: string | null;
  subtitle: string;
  gradient?: string;
  imageSrc?: string | null;
  className?: string;
  children?: ReactNode;
}

export const GameCard = ({
  title,
  durationMinutes,
  mentalDifficulty = "Neuvedeno",
  subtitle,
  gradient = "from-[#1E293B] to-[#0F172A]",
  imageSrc,
  className = "",
  children,
}: GameCardProps) => {
  return (
    <Card className={`h-full cursor-pointer ${className}`}>
      <GameCardImage gradient={gradient} imageSrc={imageSrc} title={title} />
      <div className="flex h-full flex-col">
        <GameCardContent
          title={title}
          durationMinutes={durationMinutes}
          mentalDifficulty={mentalDifficulty}
          subtitle={subtitle}
        />
        {children ? <div className="mt-auto px-5 pb-5 md:px-6 md:pb-6">{children}</div> : null}
      </div>
    </Card>
  );
};
