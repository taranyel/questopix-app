package pm2.questopix.game.domain.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import pm2.questopix.game.data.entity.ActionDataEntity;
import pm2.questopix.game.data.entity.StageDataEntity;
import pm2.questopix.game.domain.dto.GameDomainRequest;
import pm2.questopix.game.domain.dto.GameDomainResponse;
import pm2.questopix.game.domain.dto.GameDataRequest;
import pm2.questopix.game.domain.dto.GameDataResponse;
import pm2.questopix.game.domain.dto.entity.ActionDomainEntity;
import pm2.questopix.game.domain.dto.entity.AllGamesDataResponse;
import pm2.questopix.game.domain.dto.entity.StageDomainEntity;
import pm2.questopix.game.domain.dto.AllGamesDomainResponse;


@Mapper(componentModel = "spring")
public interface GameDomainMapper {
    GameDataRequest toGameDataRequest(GameDomainRequest gameDomainRequest);

    GameDomainResponse toGameDomainResponse(GameDataResponse gameDataResponse);

    @Mapping(target = "stageOrder", source = "order")
    StageDataEntity toStageDataEntity(StageDomainEntity stageDomainEntity);

    @Mapping(target = "order", source = "stageOrder")
    StageDomainEntity toStageDomainEntity(StageDataEntity stageDataEntity);

    @Mapping(target = "actionOrder", source = "order")
    ActionDataEntity toActionDataEntity(ActionDomainEntity actionDomainEntity);

    @Mapping(target = "order", source = "actionOrder")
    ActionDomainEntity toActionDomainEntity(ActionDataEntity actionDataEntity);

    AllGamesDomainResponse toAllGamesDomainResponse(AllGamesDataResponse allGamesDataResponse);
}
