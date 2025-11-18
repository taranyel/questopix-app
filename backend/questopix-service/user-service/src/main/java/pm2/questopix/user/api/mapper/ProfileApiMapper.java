package pm2.questopix.user.api.mapper;

import org.mapstruct.Mapper;
import pm2.questopix.openapi.model.ProfileResponse;
import pm2.questopix.user.domain.dto.ProfileDomainResponse;

@Mapper(componentModel = "spring")
public interface ProfileApiMapper {

    ProfileResponse toProfileResponse(ProfileDomainResponse profileDomainResponse);

}
