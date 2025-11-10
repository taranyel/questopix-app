package pm2.questopix.game.domain.dto.entity;

import lombok.Data;

import java.util.List;

@Data
public class StageDomainEntity {
    private Long stageId;
    private String name;
    private String description;
    private String image;
    private StageType stageType;
    private Integer order;
    private List<ActionDomainEntity> actions;
    private LocationDomainEntity location;
}
