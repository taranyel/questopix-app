package pm2.questopix.user.data.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import pm2.questopix.user.data.entity.UserDataEntity;

@Repository
public interface UserJpaRepository extends JpaRepository<UserDataEntity, Long> {
    UserDataEntity findByUsername(String username);
}
