package pm2.questopix.user.domain.service;

import pm2.questopix.user.domain.dto.ProfileDomainResponse;

public interface ProfileService {
    ProfileDomainResponse getCurrentUser(String authorization);
}
