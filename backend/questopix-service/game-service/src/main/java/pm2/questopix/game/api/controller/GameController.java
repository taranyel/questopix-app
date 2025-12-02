package pm2.questopix.game.api.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;
import pm2.questopix.game.api.mapper.GameApiMapper;
import pm2.questopix.game.domain.dto.AllGamesDomainResponse;
import pm2.questopix.game.domain.dto.GameDomainRequest;
import pm2.questopix.game.domain.dto.GameDomainResponse;
import pm2.questopix.game.domain.dto.GameIdDomainRequest;
import pm2.questopix.game.domain.service.GameService;
import pm2.questopix.openapi.api.GamesApi;
import pm2.questopix.openapi.model.AllGamesResponse;
import pm2.questopix.openapi.model.GameRequest;
import pm2.questopix.openapi.model.GameResponse;

import java.util.UUID;

@RestController
@RequiredArgsConstructor
public class GameController implements GamesApi {
    private final GameApiMapper gameApiMapper;
    private final GameService gameService;

    @Override
    public ResponseEntity<GameResponse> createGame(String authorization, GameRequest gameRequest) {

        GameDomainRequest gameDomainRequest = gameApiMapper.toGameDomainRequest(gameRequest.getGame(), authorization);
        GameDomainResponse gameDomainResponse = gameService.createGame(gameDomainRequest);
        GameResponse gameResponse = gameApiMapper.toGameResponse(gameDomainResponse);
        return new ResponseEntity<>(gameResponse, HttpStatus.OK);
    }

    @Override
    public ResponseEntity<GameResponse> getGame(String gameId, String authorization) {
        GameIdDomainRequest gameIdDomainRequest = gameApiMapper.toGetGameDomainRequest(UUID.fromString(gameId), authorization);
        GameDomainResponse gameDomainResponse = gameService.getGame(gameIdDomainRequest);
        GameResponse gameResponse = gameApiMapper.toGameResponse(gameDomainResponse);
        return new ResponseEntity<>(gameResponse, HttpStatus.OK);
    }

    @Override
    public ResponseEntity<AllGamesResponse> getAllGames(String authorization, String createdBy) {
        AllGamesDomainResponse allGamesDomainResponse = gameService.getAllGames(authorization);
        AllGamesResponse allGamesResponse = gameApiMapper.toAllGamesResponse(allGamesDomainResponse);
        return new ResponseEntity<>(allGamesResponse, HttpStatus.OK);
    }

    @Override
    public ResponseEntity<GameResponse> updateGame(String authorization, String gameId, GameRequest gameRequest) {
        GameDomainRequest gameDomainRequest = gameApiMapper.toGameDomainRequest(gameRequest.getGame(), authorization);
        GameDomainResponse gameDomainResponse = gameService.updateGame(gameDomainRequest, gameId);
        GameResponse gameResponse = gameApiMapper.toGameResponse(gameDomainResponse);
        return new ResponseEntity<>(gameResponse, HttpStatus.OK);
    }

    @Override
    public ResponseEntity<GameResponse> changeGameState(String authorization, String gameId, Boolean isPublished, Boolean isPublic) {
        GameIdDomainRequest gameIdDomainRequest = gameApiMapper.toGetGameDomainRequest(UUID.fromString(gameId), authorization);
        GameDomainResponse gameDomainResponse = gameService.changeGameState(gameIdDomainRequest, isPublished, isPublic);
        GameResponse gameResponse = gameApiMapper.toGameResponse(gameDomainResponse);
        return new ResponseEntity<>(gameResponse, HttpStatus.OK);
    }

    @Override
    public ResponseEntity<Void> deleteGame(String authorization, String gameId) {
        GameIdDomainRequest gameIdDomainRequest = gameApiMapper.toGetGameDomainRequest(UUID.fromString(gameId), authorization);
        gameService.deleteGame(gameIdDomainRequest);
        return new ResponseEntity<>(HttpStatus.OK);
    }
}
