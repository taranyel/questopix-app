package pm2.questopix.game.domain.mapper;

import org.mapstruct.Mapper;
import pm2.questopix.game.domain.dto.GameDomainRequest;
import pm2.questopix.game.domain.dto.GameDomainResponse;
import pm2.questopix.game.domain.dto.GameDataRequest;
import pm2.questopix.game.domain.dto.GameDataResponse;

@Mapper(componentModel = "spring")
public interface GameDomainMapper {
    GameDataRequest toGameDataRequest(GameDomainRequest gameDomainRequest);

    GameDomainResponse toGameDomainResponse(GameDataResponse gameDataResponse);
}
