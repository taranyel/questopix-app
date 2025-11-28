package pm2.questopix.game.domain.dto;

import lombok.Builder;
import lombok.Data;
import pm2.questopix.game.data.entity.GameDataEntity;

@Data
@Builder
public class GameDataRequest {
    GameDataEntity game;
}
