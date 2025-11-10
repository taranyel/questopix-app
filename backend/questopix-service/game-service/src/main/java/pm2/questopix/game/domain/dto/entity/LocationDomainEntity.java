package pm2.questopix.game.domain.dto.entity;

import lombok.Data;

import java.util.List;

@Data
public class LocationDomainEntity {
    private Long locationId;
    private String description;
    private List<CoordinateDomainEntity> coordinates;
}
