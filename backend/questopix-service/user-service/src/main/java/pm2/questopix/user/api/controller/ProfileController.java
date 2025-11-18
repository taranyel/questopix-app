package pm2.questopix.user.api.controller;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;
import pm2.questopix.openapi.api.ProfileApi;
import pm2.questopix.openapi.model.ProfileResponse;
import pm2.questopix.user.api.mapper.ProfileApiMapper;
import pm2.questopix.user.domain.dto.ProfileDomainResponse;
import pm2.questopix.user.domain.service.ProfileService;

@RestController
@AllArgsConstructor
public class ProfileController implements ProfileApi {
    private final ProfileService profileService;
    private final ProfileApiMapper mapper;

    @Override
    public ResponseEntity<ProfileResponse> getCurrentUser(String authorization) {
        ProfileDomainResponse profileDomainResponse = profileService.getCurrentUser(authorization);
        ProfileResponse profileResponse = mapper.toProfileResponse(profileDomainResponse);
        return new ResponseEntity<>(profileResponse, HttpStatus.OK);
    }
}
