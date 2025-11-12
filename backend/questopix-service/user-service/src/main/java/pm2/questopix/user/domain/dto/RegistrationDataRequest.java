package pm2.questopix.user.domain.dto;

import lombok.Data;
import pm2.questopix.user.data.entity.UserDataEntity;

@Data
public class RegistrationDataRequest {
    UserDataEntity user;
}
