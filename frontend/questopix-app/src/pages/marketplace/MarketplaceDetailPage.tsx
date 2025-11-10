import { useParams } from '@tanstack/react-router';
import { marketplaceDetailRoute } from 'src/routes/router';

const MarketplaceDetailPage = () => {
    const { gameId }: { gameId: string } = useParams({ from: marketplaceDetailRoute.id });

    return (
        <div>
            <h1>Marketplace Detail Page for game {gameId}</h1>
        </div>
    );
};

export default MarketplaceDetailPage;