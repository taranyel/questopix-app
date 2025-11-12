package pm2.questopix.game.domain.dto.entity;

import lombok.Data;
import pm2.questopix.game.data.entity.GameDataEntity;

import java.util.List;

@Data
public class AllGamesDataResponse {
    List<GameDataEntity> games;
}
