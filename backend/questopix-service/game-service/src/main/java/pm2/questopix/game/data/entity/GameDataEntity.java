package pm2.questopix.game.data.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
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
import java.util.UUID;

@Data
@Entity
@Table(name = "game")
public class GameDataEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID gameId;

    @Column(nullable = false)
    private String name;

    private String description;

    @Column(nullable = false)
    private String coverImage;

    private String startText;
    private String endText;
    private String expectedDuration;
    private Integer mentalDifficulty;
    private Integer physicalDifficulty;
    private Boolean isPublic = false;
    private Boolean isPublished = false;

    @Column(nullable = false)
    private String creatorUsername;

    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @JoinColumn(name = "game_id")
    private List<StageDataEntity> stages = new ArrayList<>();
}
