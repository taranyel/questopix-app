package pm2.questopix.game.data.repository;

import org.springframework.stereotype.Repository;
import pm2.questopix.game.domain.dto.GameDataRequest;
import pm2.questopix.game.domain.dto.GameDataResponse;
import pm2.questopix.game.domain.dto.entity.AllGamesDataResponse;

import java.util.UUID;

@Repository
public interface GameRepository {
    GameDataResponse createGame(GameDataRequest gameDataRequest);

    GameDataResponse getGame(UUID gameId);

    AllGamesDataResponse getAllGamesByCreatorUsername(String username);

    AllGamesDataResponse getAllPublicGames();

    GameDataResponse updateGame(GameDataRequest gameDataRequest);

    void changeGameState(UUID gameId, Boolean isPublic, Boolean isPublished);

    void deleteGame(UUID gameId);
}
