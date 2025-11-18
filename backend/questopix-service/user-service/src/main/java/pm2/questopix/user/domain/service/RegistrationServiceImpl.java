package pm2.questopix.user.domain.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import pm2.questopix.user.data.repository.UserRepository;
import pm2.questopix.user.domain.dto.RegistrationDataRequest;
import pm2.questopix.user.domain.dto.RegistrationDomainRequest;
import pm2.questopix.user.domain.mapper.RegistrationDomainMapper;

@Service
@Slf4j
@RequiredArgsConstructor
public class RegistrationServiceImpl implements RegistrationService {
    private final UserRepository userRepository;
    private final RegistrationDomainMapper registrationDomainMapper;

    @Override
    public void registerUser(RegistrationDomainRequest registrationDomainRequest) {
        log.info("Registering user: {}", registrationDomainRequest);
        RegistrationDataRequest registrationDataRequest = registrationDomainMapper.toRegistrationDataRequest(registrationDomainRequest);
        try {
            userRepository.createUser(registrationDataRequest);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
        log.info("User registered successfully");
    }
}
