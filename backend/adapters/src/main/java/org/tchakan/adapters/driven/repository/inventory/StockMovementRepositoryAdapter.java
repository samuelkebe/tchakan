package org.tchakan.adapters.driven.repository.inventory;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.tchakan.adapters.driven.repository.catalog.ProduitVariantJpaRepository;
import org.tchakan.adapters.entities.StockMouvementEntity;
import org.tchakan.domain.model.inventory.StockMovement;
import org.tchakan.domain.ports.driven.inventory.StockMovementRepository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
@Transactional
public class StockMovementRepositoryAdapter implements StockMovementRepository {
    private final StockMovementJpaRepository movementJpa;
    private final ProduitVariantJpaRepository variantJpa;

    public StockMovementRepositoryAdapter(StockMovementJpaRepository movementJpa, ProduitVariantJpaRepository variantJpa) {
        this.movementJpa = movementJpa;
        this.variantJpa = variantJpa;
    }

    @Override
    public StockMovement save(StockMovement movement) {
        return movementJpa.saveAndFlush(StockMouvementEntity.toEntity(movement)).toDomain();
    }

    @Override
    @Transactional(readOnly = true)
    public List<StockMovement> findByVariantId(Long variantId) {
        return movementJpa.findByVariantId(variantId).stream()
                .map(StockMouvementEntity::toDomain).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<StockMovement> findByOrderReference(String orderReference) {
        return movementJpa.findByReferenceCommande(orderReference).stream()
                .map(StockMouvementEntity::toDomain).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<StockMovement> findByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        return movementJpa.findByPeriode(startDate, endDate).stream()
                .map(StockMouvementEntity::toDomain).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<StockMovement> findAll() {
        return movementJpa.findAllRecentsDabord().stream()
                .map(StockMouvementEntity::toDomain).toList();
    }
}
