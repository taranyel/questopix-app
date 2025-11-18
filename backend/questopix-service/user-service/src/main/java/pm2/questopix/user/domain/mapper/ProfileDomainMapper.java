package pm2.questopix.user.domain.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import pm2.questopix.user.domain.dto.ProfileDataResponse;
import pm2.questopix.user.domain.dto.ProfileDomainResponse;

@Mapper(componentModel = "spring")
public interface ProfileDomainMapper {

    @Mapping(target = "user.userId", source = "user.user_id")
    @Mapping(target = "user.firstName", source = "user.first_name")
    @Mapping(target = "user.lastName", source = "user.last_name")
    ProfileDomainResponse toProfileDomainResponse(ProfileDataResponse profileDataResponse);
}
