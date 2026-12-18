package org.tchakan.adapters.driven.repository.order;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.tchakan.adapters.entities.CommandeEntity;
import org.tchakan.domain.model.order.Order;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/** Requêtes en JPQL : les champs en snake_case ne se prêtent pas aux méthodes dérivées. */
public interface OrderJpaRepository extends JpaRepository<CommandeEntity, Long> {
    @Query("SELECT c FROM CommandeEntity c WHERE c.numero_commande = :numero")
    Optional<CommandeEntity> findByNumero(@Param("numero") String numero);

    @Query("SELECT c FROM CommandeEntity c ORDER BY c.date_commande DESC")
    List<CommandeEntity> findAllRecentesDabord();

    @Query("SELECT c FROM CommandeEntity c WHERE c.status = :status ORDER BY c.date_commande DESC")
    List<CommandeEntity> findByStatus(@Param("status") Order.OrderStatus status);

    @Query("SELECT c FROM CommandeEntity c WHERE c.client.id = :clientId ORDER BY c.date_commande DESC")
    List<CommandeEntity> findByClientId(@Param("clientId") Long clientId);

    @Query("SELECT c FROM CommandeEntity c WHERE c.date_commande BETWEEN :debut AND :fin ORDER BY c.date_commande DESC")
    List<CommandeEntity> findByPeriode(@Param("debut") LocalDateTime debut, @Param("fin") LocalDateTime fin);

    @Query("SELECT COUNT(c) > 0 FROM CommandeEntity c WHERE c.numero_commande = :numero")
    boolean existsByNumero(@Param("numero") String numero);

    boolean existsByClient_Id(Long clientId);

    long countByStatus(Order.OrderStatus status);
}
