package pm2.questopix.user.domain.service;

import pm2.questopix.user.domain.dto.RegistrationDomainRequest;

public interface RegistrationService {
    void registerUser(RegistrationDomainRequest registrationDomainRequest);
}
