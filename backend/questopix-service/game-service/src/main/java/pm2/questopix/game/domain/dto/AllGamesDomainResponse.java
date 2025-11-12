package pm2.questopix.game.domain.dto;

import lombok.Data;
import pm2.questopix.game.domain.dto.entity.GameDomainEntity;

import java.util.List;

@Data
public class AllGamesDomainResponse {
    List<GameDomainEntity> games;
}
