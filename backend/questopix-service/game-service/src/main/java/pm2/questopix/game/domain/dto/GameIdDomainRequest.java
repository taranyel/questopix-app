package pm2.questopix.game.domain.dto;

import lombok.Data;

import java.util.UUID;

@Data
public class GameIdDomainRequest {
    private UUID gameId;
    private String authorization;
}
