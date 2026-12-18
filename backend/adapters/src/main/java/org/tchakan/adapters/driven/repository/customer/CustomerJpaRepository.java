package org.tchakan.adapters.driven.repository.customer;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.tchakan.adapters.entities.ClientEntity;

import java.util.List;
import java.util.Optional;

public interface CustomerJpaRepository extends JpaRepository<ClientEntity, Long> {
    Optional<ClientEntity> findByPhone(String phone);

    boolean existsByPhone(String phone);

    boolean existsByEmailIgnoreCase(String email);

    @Query("SELECT c FROM ClientEntity c WHERE LOWER(c.name) LIKE LOWER(CONCAT('%', :name, '%')) ORDER BY c.name")
    List<ClientEntity> searchByName(@Param("name") String name);
}
