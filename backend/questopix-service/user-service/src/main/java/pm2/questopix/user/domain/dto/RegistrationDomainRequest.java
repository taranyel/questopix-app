package pm2.questopix.user.domain.dto;

import lombok.Data;
import pm2.questopix.user.domain.dto.entity.UserDomainEntity;

@Data
public class RegistrationDomainRequest {
    UserDomainEntity user;
}
