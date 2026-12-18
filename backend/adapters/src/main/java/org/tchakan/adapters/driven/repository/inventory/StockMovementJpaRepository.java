package org.tchakan.adapters.driven.repository.inventory;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.tchakan.adapters.entities.StockMouvementEntity;

import java.time.LocalDateTime;
import java.util.List;

/** Requêtes en JPQL : les champs en snake_case ne se prêtent pas aux méthodes dérivées. */
public interface StockMovementJpaRepository extends JpaRepository<StockMouvementEntity, Long> {
    @Query("SELECT m FROM StockMouvementEntity m WHERE m.variant.id = :variantId ORDER BY m.date_mouvement DESC, m.id DESC")
    List<StockMouvementEntity> findByVariantId(@Param("variantId") Long variantId);

    @Query("SELECT m FROM StockMouvementEntity m WHERE m.reference_commande = :reference ORDER BY m.date_mouvement DESC, m.id DESC")
    List<StockMouvementEntity> findByReferenceCommande(@Param("reference") String reference);

    @Query("SELECT m FROM StockMouvementEntity m WHERE m.date_mouvement BETWEEN :debut AND :fin ORDER BY m.date_mouvement DESC, m.id DESC")
    List<StockMouvementEntity> findByPeriode(@Param("debut") LocalDateTime debut, @Param("fin") LocalDateTime fin);

    @Query("SELECT m FROM StockMouvementEntity m ORDER BY m.date_mouvement DESC, m.id DESC")
    List<StockMouvementEntity> findAllRecentsDabord();
}
