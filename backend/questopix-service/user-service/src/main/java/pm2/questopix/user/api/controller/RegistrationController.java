package pm2.questopix.user.api.controller;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;
import pm2.questopix.openapi.api.RegistrationApi;
import pm2.questopix.openapi.model.UserPrivate;
import pm2.questopix.user.api.mapper.RegistrationApiMapper;
import pm2.questopix.user.domain.dto.RegistrationDomainRequest;
import pm2.questopix.user.domain.service.RegistrationService;

@RestController
@AllArgsConstructor
public class RegistrationController implements RegistrationApi {
    private final RegistrationService registrationService;
    private final RegistrationApiMapper registrationApiMapper;

    @Override
    public ResponseEntity<Void> registerUser(UserPrivate user) {
        RegistrationDomainRequest registrationDomainRequest = registrationApiMapper.toUserDomainEntity(user);
        registrationService.registerUser(registrationDomainRequest);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
}
