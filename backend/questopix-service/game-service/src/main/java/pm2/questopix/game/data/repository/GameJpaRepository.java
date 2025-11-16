package pm2.questopix.game.data.repository;

import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import pm2.questopix.game.data.entity.GameDataEntity;

import java.util.List;
import java.util.UUID;

@Repository
public interface GameJpaRepository extends JpaRepository<GameDataEntity, UUID> {
    List<GameDataEntity> findAllByIsPublicTrue();

    List<GameDataEntity> findAllByCreatorUsername(String username);

    @Modifying
    @Transactional
    @Query("""
                UPDATE GameDataEntity g\s
                SET g.isPublic = :isPublic,\s
                    g.isPublished = :isPublished\s
                WHERE g.gameId = :gameId
            """)
    void updateIsPublishedAndIsPublic(UUID gameId, Boolean isPublic, Boolean isPublished);
}
