package pm2.questopix.user.domain.dto;

import lombok.Data;
import pm2.questopix.user.domain.dto.entity.ProfileDomainEntity;

@Data
public class ProfileDomainResponse {
    ProfileDomainEntity user;
}
