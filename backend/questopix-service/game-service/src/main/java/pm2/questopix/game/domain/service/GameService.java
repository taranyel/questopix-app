package pm2.questopix.game.domain.service;

import pm2.questopix.game.domain.dto.GameDomainRequest;
import pm2.questopix.game.domain.dto.GameDomainResponse;

public interface GameService {
    GameDomainResponse createGame(GameDomainRequest request);
}
