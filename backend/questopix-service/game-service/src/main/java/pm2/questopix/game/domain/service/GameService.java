package pm2.questopix.game.domain.service;

import pm2.questopix.game.domain.dto.AllGamesDomainResponse;
import pm2.questopix.game.domain.dto.GameDomainRequest;
import pm2.questopix.game.domain.dto.GameDomainResponse;
import pm2.questopix.game.domain.dto.GameIdDomainRequest;


public interface GameService {
    GameDomainResponse createGame(GameDomainRequest request);

    GameDomainResponse getGame(GameIdDomainRequest request);

    AllGamesDomainResponse getAllGames(String authorization);

    GameDomainResponse updateGame(GameDomainRequest request, String gameId);

    GameDomainResponse changeGameState(GameIdDomainRequest request, Boolean isPublished, Boolean isPublic);

    void deleteGame(GameIdDomainRequest request);
}
