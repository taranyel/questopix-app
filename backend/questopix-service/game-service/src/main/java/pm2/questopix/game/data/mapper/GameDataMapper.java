package pm2.questopix.game.data.mapper;

import org.mapstruct.Mapper;
import pm2.questopix.game.data.entity.GameDataEntity;
import pm2.questopix.game.domain.dto.GameDomainEntity;

@Mapper(componentModel = "spring")
public interface GameDataMapper {
    GameDataEntity toGameEntity(GameDomainEntity gameDomainEntity);

    GameDomainEntity toGameDto(GameDataEntity gameDataEntity);
}
