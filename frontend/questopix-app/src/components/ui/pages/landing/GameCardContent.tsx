import React from "react";
import { Brain } from "lucide-react";
import { Tag } from "../../Tag";

export interface GameCardContentProps {
  title: string;
  durationMinutes?: number | string | null;
  mentalDifficulty?: string | null;
  subtitle: string;
}

const formatDuration = (duration?: number | string | null) => {
  if (duration === null || duration === undefined || duration === "") return "Délka: neuvedena";
  const numeric = Number(duration);
  if (Number.isFinite(numeric)) return `Délka: ${numeric} min`;
  if (typeof duration === "string") return `Délka: ${duration}`;
  return "Délka: neuvedena";
};

export const GameCardContent: React.FC<GameCardContentProps> = ({
  title,
  durationMinutes,
  mentalDifficulty = "Bez hodnocení",
  subtitle,
}) => {
  return (
    <div className="p-4 md:p-5">
      <div className="mb-3 flex items-center justify-between md:mb-4">
        <Tag>{formatDuration(durationMinutes)}</Tag>
        <div className="flex items-center gap-1">
          <Brain className="h-3.5 w-3.5 text-accent-primary md:h-4 md:w-4" />
          <span className="text-xs font-medium text-text-primary md:text-sm">{mentalDifficulty}</span>
        </div>
      </div>

      <h3 className="mb-2 text-lg font-bold text-text-primary md:mb-3 md:text-xl">{title}</h3>
      <p className="text-sm text-text-secondary md:text-base">{subtitle}</p>
    </div>
  );
};
