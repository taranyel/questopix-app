package pm2.questopix.game.domain.dto;

import lombok.Data;
import pm2.questopix.user.domain.dto.UserDomainEntity;

@Data
public class GameDomainResponse {
    private GameDomainEntity game;
    private UserDomainEntity user;
}
