package pm2.questopix.game.data.repository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import pm2.questopix.game.data.entity.GameDataEntity;
import pm2.questopix.game.data.mapper.GameDataMapper;
import pm2.questopix.game.domain.dto.GameDomainEntity;
import pm2.questopix.game.domain.dto.GameDataRequest;
import pm2.questopix.game.domain.dto.GameDataResponse;

@Service
@RequiredArgsConstructor
public class GameRepositoryImpl implements GameRepository {
    private final GameJpaRepository gameJpaRepository;
    private final GameDataMapper gameDataMapper;

    @Override
    public GameDataResponse createGame(GameDataRequest gameDataRequest) {
        GameDataResponse gameDataResponse = new GameDataResponse();
        GameDataEntity gameDataEntityToSave = gameDataMapper.toGameEntity(gameDataRequest.getGame());
        GameDataEntity gameDataEntity = gameJpaRepository.save(gameDataEntityToSave);
        GameDomainEntity gameDomainEntity = gameDataMapper.toGameDto(gameDataEntity);
        gameDataResponse.setGame(gameDomainEntity);
        return gameDataResponse;
    }
}
