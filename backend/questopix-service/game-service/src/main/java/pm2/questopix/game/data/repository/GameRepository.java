package pm2.questopix.game.data.repository;

import org.springframework.stereotype.Repository;
import pm2.questopix.game.domain.dto.GameDataRequest;
import pm2.questopix.game.domain.dto.GameDataResponse;

@Repository
public interface GameRepository {
    GameDataResponse createGame(GameDataRequest gameDataRequest);
}
