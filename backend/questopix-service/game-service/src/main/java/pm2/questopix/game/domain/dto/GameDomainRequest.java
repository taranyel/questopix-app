package pm2.questopix.game.domain.dto;

import lombok.Data;

@Data
public class GameDomainRequest {
    private GameDomainEntity game;
    private String authorization;
}
