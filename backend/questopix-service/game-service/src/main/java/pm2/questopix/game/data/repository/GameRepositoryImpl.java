package pm2.questopix.game.data.repository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import pm2.questopix.game.data.entity.GameDataEntity;
import pm2.questopix.game.domain.dto.GameDataRequest;
import pm2.questopix.game.domain.dto.GameDataResponse;

@Service
@RequiredArgsConstructor
public class GameRepositoryImpl implements GameRepository {
    private final GameJpaRepository gameJpaRepository;

    @Override
    public GameDataResponse createGame(GameDataRequest gameDataRequest) {
        GameDataResponse gameDataResponse = new GameDataResponse();
        GameDataEntity gameDataEntity = gameJpaRepository.save(gameDataRequest.getGame());
        gameDataResponse.setGame(gameDataEntity);
        return gameDataResponse;
    }
}
