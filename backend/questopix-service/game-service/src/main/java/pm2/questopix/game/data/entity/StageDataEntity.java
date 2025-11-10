package pm2.questopix.game.data.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.util.List;

@Data
@Entity
public class StageDataEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String name;
  private String description;
  private String image;
  private String stageType;
  private Integer order;

  @OneToOne
  private LocationDataEntity location;

  @OneToMany
  private List<ActionDataEntity> action;

}
