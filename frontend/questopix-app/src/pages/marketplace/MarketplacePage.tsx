import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Container } from "src/components/ui/Container";
import { ghostClass } from "src/components/ui/Button";
import { GameCard } from "src/components/ui/pages/landing/GameCard";
import PathConstants from "src/routes/PathConstants";
import { useMarketplaceGames } from "src/hooks/useMarketplaceGames";
import GameNoLoad from "src/components/ui/pages/marketplace/detail/GameNoLoad";
import { MARKETPLACE_STRINGS } from "src/lib/marketplace-strings";

const cardGradients = [
    "from-[#1E293B] to-[#0F172A]",
    "from-[#0F172A] to-[#172554]",
    "from-[#1e1b4b] to-[#0f172a]",
];

const MarketplacePage = () => {
    const {
        data: games = [],
        isLoading,
        isError,
        error,
        refetch,
        isFetching,
    } = useMarketplaceGames();

    const [searchTerm, setSearchTerm] = useState("");

    const filteredGames = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();
        if (!query) return games;

        return games.filter((game) =>
            (game.name ?? "").toLowerCase().includes(query),
        );
    }, [games, searchTerm]);

    const hasNoGames = !isLoading && !isError && games.length === 0;
    const hasNoMatches =
        !isLoading && !isError && games.length > 0 && filteredGames.length === 0;

    return (
        <div className="bg-background-primary text-text-primary">
            <Container className="py-10 space-y-8">
                <div className="flex flex-col items-center gap-4 text-center">
                    <h1 className="text-3xl font-semibold text-accent-primary md:text-4xl">
                        {MARKETPLACE_STRINGS.page.title}
                    </h1>
                    <p className="max-w-2xl text-text-secondary">
                        {MARKETPLACE_STRINGS.page.subtitle}
                    </p>
                    <div className="w-full max-w-3xl pt-2">
                        <div className="relative rounded-full bg-gradient-to-r from-accent-primary/30 via-accent-primary/15 to-accent-primary/30 p-[1px] shadow-[0_0_25px_rgba(20,184,166,0.25)]">
                            <div className="flex items-center gap-3 rounded-full bg-background-secondary/80 px-5 py-3 text-text-secondary backdrop-blur focus-within:ring-2 focus-within:ring-accent-primary/60">
                                <Search className="h-5 w-5 text-accent-primary" aria-hidden="true" />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(event) => setSearchTerm(event.target.value)}
                                    placeholder={MARKETPLACE_STRINGS.page.searchPlaceholder}
                                    aria-label={MARKETPLACE_STRINGS.page.searchAriaLabel}
                                    className="w-full bg-transparent text-text-primary placeholder:text-text-secondary focus:outline-none"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/** For testing only remove in prod */}
                <div className="flex justify-end">
                    <button
                        className={`${ghostClass} ${isFetching ? "opacity-70 cursor-not-allowed" : ""}`}
                        onClick={() => refetch()}
                        disabled={isFetching}
                    >
                        {isFetching ? MARKETPLACE_STRINGS.page.refreshLoadingLabel : MARKETPLACE_STRINGS.page.refreshLabel}
                    </button>
                </div>

                {/** Loading games */}
                {isLoading && (
                    <div className="text-text-secondary">{MARKETPLACE_STRINGS.page.loadingLabel}</div>
                )}

                {/** Error loading games */}
                {isError && (
                    <div className="flex flex-col gap-3 rounded-xl border border-background-tertiary bg-background-secondary p-6">
                        <GameNoLoad
                            errorMessage={error?.message}
                            onRetry={() => refetch()}
                            isFetching={isFetching}
                        />
                    </div>
                )}

                {/* No games available */}
                {hasNoGames && (
                    <div className="rounded-xl border border-background-tertiary bg-background-secondary p-6 text-text-secondary">
                        {MARKETPLACE_STRINGS.page.emptyLabel}
                    </div>
                )}

                {/* No filtered results */}
                {hasNoMatches && (
                    <div className="rounded-xl border border-background-tertiary bg-background-secondary p-6 text-text-secondary">
                        {MARKETPLACE_STRINGS.page.noMatchesLabel}
                    </div>
                )}

                {/* Games available */}
                {filteredGames.length > 0 && (
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {filteredGames.map((game, index) => {
                            const durationMinutes = game.expectedDuration ?? null;
                            const gradient = cardGradients[index % cardGradients.length];

                            return (
                                <Link
                                    key={game.gameId}
                                    to={PathConstants.MARKETPLACE_DETAIL}
                                    params={{ gameId: game.gameId }}
                                    className="block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary"
                                >
                                    <GameCard
                                        title={game.name}
                                        durationMinutes={durationMinutes}
                                        mentalDifficulty={
                                            game.mentalDifficulty !== null && game.mentalDifficulty !== undefined
                                                ? MARKETPLACE_STRINGS.page.difficultyValue(game.mentalDifficulty)
                                                : MARKETPLACE_STRINGS.page.difficultyUnknown
                                        }
                                        subtitle=""
                                        gradient={gradient}
                                        imageSrc={game.coverImage}
                                        className="h-full"
                                    />
                                </Link>
                            );
                        })}
                    </div>
                )}
            </Container>
        </div>
    );
};

export default MarketplacePage;

