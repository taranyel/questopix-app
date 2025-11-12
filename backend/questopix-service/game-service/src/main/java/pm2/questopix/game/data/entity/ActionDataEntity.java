package pm2.questopix.game.data.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Table;
import jakarta.persistence.Column;
import jakarta.persistence.Id;
import lombok.Data;

@Data
@Entity
@Table(name = "action")
public class ActionDataEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long actionId;

  @Column(nullable = false)
  private String actionType;

  @Column(nullable = false)
  private String content;

  private Integer scoreChange;
  private Integer actionOrder;
}
