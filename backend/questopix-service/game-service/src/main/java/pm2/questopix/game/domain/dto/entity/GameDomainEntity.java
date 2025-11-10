package pm2.questopix.game.domain.dto.entity;

import lombok.Data;

import java.util.List;
import java.util.UUID;

@Data
public class GameDomainEntity {
    private UUID gameId;
    private String name;
    private String description;
    private String coverImage;
    private String startText;
    private String endText;
    private Integer expectedDuration;
    private Integer mentalDifficulty;
    private Integer physicalDifficulty;
    private Boolean isPublic;
    private Boolean isPublished;
    private String creatorUsername;
    private List<StageDomainEntity> stages;
}
