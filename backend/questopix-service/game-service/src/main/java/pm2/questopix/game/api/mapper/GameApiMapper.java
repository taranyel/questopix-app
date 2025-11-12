package pm2.questopix.game.api.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import pm2.questopix.game.domain.dto.GameDomainRequest;
import pm2.questopix.game.domain.dto.GameDomainResponse;
import pm2.questopix.game.domain.dto.GameIdDomainRequest;
import pm2.questopix.openapi.model.Game;
import pm2.questopix.openapi.model.GameResponse;

import java.util.UUID;

@Mapper(componentModel = "spring")
public interface GameApiMapper {

    @Mapping(target = "game", source = "game")
    @Mapping(target = "authorization", source = "authorization")
    GameDomainRequest toGameDomainRequest(Game game, String authorization);

    @Mapping(target = "creator.username", source = "game.creatorUsername")
    GameResponse toGameResponse(GameDomainResponse gameDomainResponse);

    @Mapping(target = "gameId", source = "gameId")
    @Mapping(target = "authorization", source = "authorization")
    GameIdDomainRequest toGetGameDomainRequest(UUID gameId, String authorization);
}
