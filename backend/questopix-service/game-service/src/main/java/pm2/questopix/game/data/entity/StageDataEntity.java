package pm2.questopix.game.data.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.OneToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.CascadeType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.FetchType;
import jakarta.persistence.Table;
import jakarta.persistence.Column;
import jakarta.persistence.Id;
import lombok.Data;

import java.util.ArrayList;
import java.util.List;

@Data
@Entity
@Table(name = "stage")
public class StageDataEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long stageId;

  @Column(nullable = false)
  private String name;

  private String description;
  private String image;

  @Column(nullable = false)
  private String stageType;

  private Integer stageOrder;

  @OneToOne(cascade = CascadeType.ALL, orphanRemoval = true)
  @JoinColumn(name = "stage_id")
  private LocationDataEntity location;

  @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
  @JoinColumn(name = "stage_id")
  private List<ActionDataEntity> actions = new ArrayList<>();
}
