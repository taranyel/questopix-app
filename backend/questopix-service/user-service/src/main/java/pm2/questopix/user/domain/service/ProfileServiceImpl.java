package pm2.questopix.user.domain.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import pm2.questopix.shared.JWTDecoder;
import pm2.questopix.shared.UserInfo;
import pm2.questopix.user.data.repository.UserRepository;
import pm2.questopix.user.domain.dto.ProfileDataResponse;
import pm2.questopix.user.domain.dto.ProfileDomainResponse;
import pm2.questopix.user.domain.mapper.ProfileDomainMapper;

@Service
@Slf4j
@RequiredArgsConstructor
public class ProfileServiceImpl implements ProfileService {
    private final JWTDecoder jwtDecoder;
    private final UserRepository userRepository;
    private final ProfileDomainMapper mapper;

    @Override
    public ProfileDomainResponse getCurrentUser(String authorization) {
        log.info("Getting current user");
        UserInfo userInfo = jwtDecoder.extractUserInfoFromJWT(authorization);
        ProfileDataResponse profileDataResponse = userRepository.getUserByUsername(userInfo.getUsername());

        log.info("User found");
        return mapper.toProfileDomainResponse(profileDataResponse);
    }
}
