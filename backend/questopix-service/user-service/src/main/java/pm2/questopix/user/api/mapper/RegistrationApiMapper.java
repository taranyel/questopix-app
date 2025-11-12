package pm2.questopix.user.api.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import pm2.questopix.openapi.model.UserPrivate;
import pm2.questopix.user.domain.dto.RegistrationDomainRequest;

@Mapper(componentModel = "spring")
public interface RegistrationApiMapper {

    @Mapping(target = "user.username", source = "username")
    @Mapping(target = "user.email", source = "email")
    @Mapping(target = "user.firstName", source = "firstName")
    @Mapping(target = "user.lastName", source = "lastName")
    RegistrationDomainRequest toUserDomainEntity(UserPrivate userPrivate);
}
