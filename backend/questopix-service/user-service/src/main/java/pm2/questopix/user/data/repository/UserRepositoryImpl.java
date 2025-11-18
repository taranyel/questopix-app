package pm2.questopix.user.data.repository;

import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import pm2.questopix.user.data.entity.UserDataEntity;
import pm2.questopix.user.domain.dto.ProfileDataResponse;
import pm2.questopix.user.domain.dto.RegistrationDataRequest;

@Service
@AllArgsConstructor
public class UserRepositoryImpl implements UserRepository {
    private final UserJpaRepository userJpaRepository;

    @Override
    public void createUser(RegistrationDataRequest registrationDataRequest) {
        userJpaRepository.save(registrationDataRequest.getUser());
    }

    @Override
    public ProfileDataResponse getUserByUsername(String username) {
        ProfileDataResponse profileDataResponse = new ProfileDataResponse();
        UserDataEntity userDataEntity = userJpaRepository.findByUsername(username);
        profileDataResponse.setUser(userDataEntity);
        return profileDataResponse;
    }
}
