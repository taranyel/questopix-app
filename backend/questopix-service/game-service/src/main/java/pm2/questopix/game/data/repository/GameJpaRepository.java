package pm2.questopix.game.data.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import pm2.questopix.game.data.entity.GameDataEntity;

import java.util.UUID;

@Repository
public interface GameJpaRepository extends JpaRepository<GameDataEntity, UUID> {
}
