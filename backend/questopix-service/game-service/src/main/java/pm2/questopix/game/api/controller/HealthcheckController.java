package pm2.questopix.game.api.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;
import pm2.questopix.openapi.api.HealthcheckApi;

@RestController
public class HealthcheckController implements HealthcheckApi {

    @Override
    public ResponseEntity<Void> healthcheck() {
        return new ResponseEntity<>(HttpStatus.OK);
    }
}
