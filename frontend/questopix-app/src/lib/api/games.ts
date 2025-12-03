import config from "src/lib/config";
import type { GameDomainEntity } from "src/types/game";

type MarketplaceGameApiEntry = {
    creator?: { username?: string | null } | null;
    game?: GameDomainEntity | null;
};

type MarketplaceGamesApiResponse =
    | GameDomainEntity[]
    | {
          games?: MarketplaceGameApiEntry[] | GameDomainEntity[] | null;
      };

const normalizeGame = (entry: MarketplaceGameApiEntry | GameDomainEntity | null | undefined): GameDomainEntity | null => {
    if (!entry) {
        return null;
    }

    // API may already return the flattened domain entity
    if ("gameId" in entry) {
        return entry;
    }

    const game = entry.game;
    if (!game) {
        return null;
    }

    const coverImage = game.coverImage;
    const normalizedCoverImage =
        typeof coverImage === "string" && coverImage.length > 0 && !coverImage.startsWith("http") && !coverImage.startsWith("data:")
            ? `data:image/png;base64,${coverImage}`
            : coverImage ?? null;

    return {
        ...game,
        coverImage: normalizedCoverImage,
        creatorUsername: entry.creator?.username ?? game.creatorUsername ?? null,
    };
};

export const getMarketplaceGames = async (): Promise<GameDomainEntity[]> => {
    const response = await fetch(`${config.apiBaseUrl}/games`);

    if (!response.ok) {
        throw new Error("Failed to fetch games.");
    }

    const data: MarketplaceGamesApiResponse = await response.json();

    const maybeGamesArray: (MarketplaceGameApiEntry | GameDomainEntity | null)[] = Array.isArray(data) ? data : data.games ?? [];

    const normalized = maybeGamesArray
        .map((item) => normalizeGame(item))
        .filter((game): game is GameDomainEntity => Boolean(game));

    return normalized;
};
