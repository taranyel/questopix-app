package pm2.questopix.game.domain.dto.entity;

import lombok.Data;

@Data
public class ActionDomainEntity {
    private Long actionId;
    private String content;
    private Integer scoreChange;
    private ActionType actionType;
    private Integer order;
}
