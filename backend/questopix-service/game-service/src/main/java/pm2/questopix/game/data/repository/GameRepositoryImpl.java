package pm2.questopix.game.data.repository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import pm2.questopix.game.data.entity.GameDataEntity;
import pm2.questopix.game.domain.dto.GameDataRequest;
import pm2.questopix.game.domain.dto.GameDataResponse;
import pm2.questopix.game.domain.dto.entity.AllGamesDataResponse;

import java.util.List;
import java.util.UUID;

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

    @Override
    public GameDataResponse getGame(UUID gameId) {
        GameDataEntity gameDataEntity = gameJpaRepository.findById(gameId).orElse(null);
        GameDataResponse gameDataResponse = new GameDataResponse();
        gameDataResponse.setGame(gameDataEntity);
        return gameDataResponse;
    }

    @Override
    public AllGamesDataResponse getAllGamesByCreatorUsername(String username) {
        List<GameDataEntity> gameDataEntityList = gameJpaRepository.findAllByCreatorUsername(username);
        return createAllGamesDataResponse(gameDataEntityList);
    }

    @Override
    public AllGamesDataResponse getAllPublicGames() {
        List<GameDataEntity> gameDataEntityList = gameJpaRepository.findAllByIsPublicTrue();
        return createAllGamesDataResponse(gameDataEntityList);
    }

    @Override
    public GameDataResponse updateGame(GameDataRequest gameDataRequest) {
        GameDataResponse gameDataResponse = new GameDataResponse();
        GameDataEntity gameDataEntity = gameJpaRepository.save(gameDataRequest.getGame());
        gameDataResponse.setGame(gameDataEntity);
        return gameDataResponse;
    }

    @Override
    public void changeGameState(UUID gameId, Boolean isPublic, Boolean isPublished) {
        gameJpaRepository.updateIsPublishedAndIsPublic(gameId, isPublic, isPublished);
    }

    @Override
    public void deleteGame(UUID gameId) {
        gameJpaRepository.deleteById(gameId);
    }

    private AllGamesDataResponse createAllGamesDataResponse(List<GameDataEntity> gameDataEntityList) {
        AllGamesDataResponse allGamesDataResponse = new AllGamesDataResponse();
        allGamesDataResponse.setGames(gameDataEntityList);
        return allGamesDataResponse;
    }
}
