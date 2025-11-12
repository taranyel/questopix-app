package pm2.questopix.user.domain.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import pm2.questopix.user.domain.dto.RegistrationDataRequest;
import pm2.questopix.user.domain.dto.RegistrationDomainRequest;

@Mapper(componentModel = "spring")
public interface RegistrationDomainMapper {

    @Mapping(target = "user.first_name", source = "user.firstName")
    @Mapping(target = "user.last_name", source = "user.lastName")
    RegistrationDataRequest toRegistrationDataRequest(RegistrationDomainRequest registrationDomainRequest);
}
