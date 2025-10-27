package pm2.questopix.game.api.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import pm2.questopix.game.domain.dto.GameDomainRequest;
import pm2.questopix.game.domain.dto.GameDomainResponse;
import pm2.questopix.openapi.model.Game;
import pm2.questopix.openapi.model.GameResponse;

@Mapper(componentModel = "spring")
public interface GameApiMapper {

    @Mapping(target = "game", source = "game")
    @Mapping(target = "authorization", source = "authorization")
    GameDomainRequest toGameDomainRequest(Game game, String authorization);

    GameResponse toGameResponse(GameDomainResponse gameDomainResponse);
}
