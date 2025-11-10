package pm2.questopix.game.domain.dto;

import lombok.Data;
import pm2.questopix.game.data.entity.GameDataEntity;

@Data
public class GameDataResponse {
    GameDataEntity game;
}
