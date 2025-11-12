package pm2.questopix.game.domain.dto;

import lombok.Data;
import pm2.questopix.game.domain.dto.entity.GameDomainEntity;

@Data
public class GameDomainResponse {
    private GameDomainEntity game;
}
