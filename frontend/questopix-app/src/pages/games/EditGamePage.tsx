import { useParams } from '@tanstack/react-router';
import { editGameRoute } from 'src/routes/router';

const EditGamePage = () => {
    const { gameId } : { gameId: string } = useParams({ from: editGameRoute.id });

    return (
        <div>
            <h1>Edit Game Page</h1>
            <p>Editing game with ID: <strong>{gameId}</strong></p>
        </div>
    );
};

export default EditGamePage;