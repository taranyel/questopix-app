package pm2.questopix.user.domain.dto.entity;

import lombok.Data;

@Data
public class UserDomainEntity {
    private Long userId;
    private String username;
    private String email;
    private String firstName;
    private String lastName;
}
