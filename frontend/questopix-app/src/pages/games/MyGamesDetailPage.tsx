import { useParams } from '@tanstack/react-router';
import { myGamesDetailRoute } from 'src/routes/router';

const MyGamesDetailPage = () => {
    const { gameId } : { gameId: string } = useParams({ from: myGamesDetailRoute.id });

    return (
        <div>
            <h1>My Games Detail Page</h1>
            <p>Viewing details for game with ID: <strong>{gameId}</strong></p>
        </div>
    );
};

export default MyGamesDetailPage;
