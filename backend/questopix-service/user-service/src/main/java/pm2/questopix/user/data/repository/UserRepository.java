package pm2.questopix.user.data.repository;

import org.springframework.stereotype.Repository;
import pm2.questopix.user.domain.dto.RegistrationDataRequest;

@Repository
public interface UserRepository {
    void createUser(RegistrationDataRequest registrationDataRequest);
}
