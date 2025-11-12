package pm2.questopix.shared;

import com.nimbusds.jwt.JWTClaimsSet;
import com.nimbusds.jwt.SignedJWT;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Component;

import java.text.ParseException;

@Component
@AllArgsConstructor
public class JWTDecoder {
    public UserInfo extractUserInfoFromJWT(String authorization) {
        String token = authorization.replaceFirst("(?i)^Bearer\\s+", "");
        UserInfo userInfo = new UserInfo();

        try {
            SignedJWT jwt = SignedJWT.parse(token);
            JWTClaimsSet claims = jwt.getJWTClaimsSet();
            userInfo.setUsername(claims.getStringClaim("preferred_username"));
            userInfo.setEmail(claims.getStringClaim("email"));
            userInfo.setFirstName(claims.getStringClaim("given_name"));
            userInfo.setLastName(claims.getStringClaim("family_name"));
        } catch (ParseException e) {
            throw new RuntimeException(e);
        }
        return userInfo;
    }
}
