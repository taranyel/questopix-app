package pm2.questopix.game.data.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

import java.util.UUID;

@Entity
public class GameDataEntity {
    @Id
    @GeneratedValue
    private UUID id;

}
