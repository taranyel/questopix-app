package pm2.questopix.game.domain.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import pm2.questopix.game.data.repository.GameRepository;
import pm2.questopix.game.domain.dto.GameDataRequest;
import pm2.questopix.game.domain.dto.GameDataResponse;
import pm2.questopix.game.domain.dto.GameDomainRequest;
import pm2.questopix.game.domain.dto.GameDomainResponse;
import pm2.questopix.game.domain.mapper.GameDomainMapper;

@Service
@RequiredArgsConstructor
public class GameServiceImpl implements GameService {
    private final GameRepository gameRepository;
    private final GameDomainMapper gameDomainMapper;

    @Override
    public GameDomainResponse createGame(GameDomainRequest gameDomainRequest) {
        GameDataRequest gameDataRequest = gameDomainMapper.toGameDataRequest(gameDomainRequest);
        GameDataResponse gameDataResponse =  gameRepository.createGame(gameDataRequest);
        return gameDomainMapper.toGameDomainResponse(gameDataResponse);
    }
}
