package pm2.questopix.game.data.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.util.List;
import java.util.UUID;

@Data
@Entity
public class GameDataEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.UUID)
  private UUID id;

  private String name;
  private String description;
  private String coverImage;
  private String startText;
  private String endText;
  private Integer expectedDuration;
  private Integer mentalDifficulty;
  private Integer physicalDifficulty;
  private Boolean isPublic;
  private Boolean isPublished;
  private String creatorUsername;

  @OneToMany
  private List<StageDataEntity> stage;

}
