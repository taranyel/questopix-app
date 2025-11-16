package pm2.questopix.game.domain.service;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import pm2.questopix.game.data.entity.GameDataEntity;
import pm2.questopix.game.data.repository.GameRepository;
import pm2.questopix.game.domain.dto.GameDomainResponse;
import pm2.questopix.game.domain.dto.GameDomainRequest;
import pm2.questopix.game.domain.dto.GameDataRequest;
import pm2.questopix.game.domain.dto.GameDataResponse;
import pm2.questopix.game.domain.dto.GameIdDomainRequest;
import pm2.questopix.game.domain.dto.AllGamesDomainResponse;
import pm2.questopix.game.domain.dto.entity.AllGamesDataResponse;
import pm2.questopix.game.domain.mapper.GameDomainMapper;
import pm2.questopix.shared.JWTDecoder;
import pm2.questopix.shared.UserInfo;

import java.util.Objects;
import java.util.UUID;


@Service
@RequiredArgsConstructor
public class GameServiceImpl implements GameService {
    private final GameRepository gameRepository;
    private final GameDomainMapper gameDomainMapper;
    private final JWTDecoder jwtDecoder;

    @Override
    public GameDomainResponse createGame(GameDomainRequest gameDomainRequest) {
        GameDataRequest gameDataRequest = gameDomainMapper.toGameDataRequest(gameDomainRequest);
        GameDataResponse gameDataResponse = gameRepository.createGame(gameDataRequest);
        return gameDomainMapper.toGameDomainResponse(gameDataResponse);
    }

    @Override
    public GameDomainResponse getGame(GameIdDomainRequest request) {
        GameDataResponse gameDataResponse = gameRepository.getGame(request.getGameId());
        GameDataEntity fetchedGame = gameDataResponse.getGame();

        if (fetchedGame == null) {
            throw new EntityNotFoundException("Game with id " + request.getGameId() + " was not found");
        }

        if (fetchedGame.getIsPublic()) {
            return gameDomainMapper.toGameDomainResponse(gameDataResponse);
        }

        if (request.getAuthorization() == null) {
            throw new AccessDeniedException("You do not have permission to access this game");
        }

        UserInfo userInfo = jwtDecoder.extractUserInfoFromJWT(request.getAuthorization());
        if (!fetchedGame.getIsPublic() && !userInfo.getUsername().equals(fetchedGame.getCreatorUsername())) {
            throw new AccessDeniedException("You do not have permission to access this game");
        }

        return gameDomainMapper.toGameDomainResponse(gameDataResponse);
    }

    @Override
    public AllGamesDomainResponse getAllGames(String authorization) {
        AllGamesDataResponse allGamesDataResponse;
        if (authorization == null) {
            allGamesDataResponse = gameRepository.getAllPublicGames();
        } else {
            UserInfo userInfo = jwtDecoder.extractUserInfoFromJWT(authorization);
            allGamesDataResponse = gameRepository.getAllGamesByCreatorUsername(userInfo.getUsername());
        }
        return gameDomainMapper.toAllGamesDomainResponse(allGamesDataResponse);
    }

    @Override
    public GameDomainResponse updateGame(GameDomainRequest request, String gameId) {
        UserInfo userInfo = jwtDecoder.extractUserInfoFromJWT(request.getAuthorization());
        GameDataResponse existingGameResponse = gameRepository.getGame(UUID.fromString(gameId));

        if (existingGameResponse == null) {
            throw new EntityNotFoundException("Game with id " + gameId + " was not found");
        }

        if (!Objects.equals(gameId, request.getGame().getGameId().toString())
                || !Objects.equals(existingGameResponse.getGame().getCreatorUsername(), userInfo.getUsername())) {
            throw new AccessDeniedException("You do not have permission to update this game");
        }

        GameDataRequest gameDataRequest = gameDomainMapper.toGameDataRequest(request);
        GameDataResponse gameDataResponse = gameRepository.updateGame(gameDataRequest);
        return gameDomainMapper.toGameDomainResponse(gameDataResponse);
    }

    @Override
    public GameDomainResponse changeGameState(GameIdDomainRequest request, Boolean isPublished, Boolean isPublic) {
        GameDataResponse existingGameResponse = gameRepository.getGame(request.getGameId());
        UserInfo userInfo = jwtDecoder.extractUserInfoFromJWT(request.getAuthorization());
        GameDataEntity fetchedGame = existingGameResponse.getGame();

        if (fetchedGame == null) {
            throw new EntityNotFoundException("Game with id " + request.getGameId() + " was not found");
        }
        if (!Objects.equals(fetchedGame.getCreatorUsername(), userInfo.getUsername())) {
            throw new AccessDeniedException("You do not have permission to change state of this game");
        }

        fetchedGame.setIsPublic(isPublic);
        fetchedGame.setIsPublished(isPublished);
        GameDataRequest gameDataRequest = new GameDataRequest();
        gameDataRequest.setGame(fetchedGame);

        GameDataResponse gameDataResponse = gameRepository.updateGame(gameDataRequest);
        return gameDomainMapper.toGameDomainResponse(gameDataResponse);
    }
}
