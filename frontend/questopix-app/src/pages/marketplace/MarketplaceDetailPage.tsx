import { useMemo } from "react";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Container } from "src/components/ui/Container";
import PathConstants from "src/routes/PathConstants";
import { marketplaceDetailRoute } from "src/routes/router";
import { useMarketplaceGames } from "src/hooks/useMarketplaceGames";
import GameNoLoad from "src/components/ui/pages/marketplace/detail/GameNoLoad";
import GameNotFound from "src/components/ui/pages/marketplace/detail/GameNotFound";
import GameLoading from "src/components/ui/pages/marketplace/detail/GameLoading";
import GameDetail from "src/components/ui/pages/marketplace/detail/GameDetail";
import { MARKETPLACE_STRINGS } from "src/lib/marketplace-strings";

const MarketplaceDetailPage = () => {
    const { gameId }: { gameId: string } = useParams({ from: marketplaceDetailRoute.id });
    const { data: games = [], isLoading, isError, error, refetch, isFetching } = useMarketplaceGames();

    const game = useMemo(() => games.find((entry) => entry.gameId === gameId), [games, gameId]);

    const coverImage = game?.coverImage;
    const description = game?.description ?? MARKETPLACE_STRINGS.detail.missingDescription;

    return (
        <div className="min-h-screen bg-background-secondary text-text-primary">
            <div className="relative isolate">
                <div className="h-60 overflow-hidden border-b border-background-tertiary bg-background-tertiary md:h-72 lg:h-80">
                    {coverImage ? (
                        <img src={coverImage} alt={game?.name ?? MARKETPLACE_STRINGS.detail.coverAltFallback} className="h-full w-full object-cover" />
                    ) : (
                        <div className="h-full w-full bg-gradient-to-r from-[#1E293B] via-[#0F172A] to-[#0B1324]" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#1E293B]/10 via-[#1E293B]/40 to-[#1E293B]" />
                </div>

                <Container className="pointer-events-none absolute inset-0 flex items-start">
                    <Link
                        to={PathConstants.MARKETPLACE}
                        className="pointer-events-auto mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-800/40 ring-2 ring-white/30 transition hover:-translate-y-[1px] hover:bg-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E293B]"
                        aria-label={MARKETPLACE_STRINGS.detail.backToMarketplaceAria}
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                </Container>
            </div>

            <Container className="py-12 md:py-16 lg:py-20">
                <div className="mx-auto max-w-4xl space-y-8">
                    {isLoading ? (
                        <GameLoading />
                    ) : isError ? (
                        <GameNoLoad errorMessage={error?.message} onRetry={() => refetch()} isFetching={isFetching} />
                    ) : !game ? (
                        <GameNotFound />
                    ) : (
                        <GameDetail game={game} description={description} />
                    )}
                </div>
            </Container>
        </div>
    );
};

export default MarketplaceDetailPage;

