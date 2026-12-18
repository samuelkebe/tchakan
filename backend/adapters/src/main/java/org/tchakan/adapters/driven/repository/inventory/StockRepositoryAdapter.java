package org.tchakan.adapters.driven.repository.inventory;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.tchakan.adapters.driven.repository.catalog.ProduitVariantJpaRepository;
import org.tchakan.adapters.entities.StockEntity;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.model.inventory.Stock;
import org.tchakan.domain.ports.driven.inventory.StockRepository;

import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class StockRepositoryAdapter implements StockRepository {
    private final StockJpaRepository stockJpa;
    private final ProduitVariantJpaRepository variantJpa;

    public StockRepositoryAdapter(StockJpaRepository stockJpa, ProduitVariantJpaRepository variantJpa) {
        this.stockJpa = stockJpa;
        this.variantJpa = variantJpa;
    }

    @Override
    public Stock save(Stock stock) {
        return stockJpa.saveAndFlush(StockEntity.toEntity(stock)).toDomain();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Stock> findById(Long id) {
        return stockJpa.findById(id).map(StockEntity::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Stock> findByVariantId(Long variantId) {
        return stockJpa.findByVariant_Id(variantId).map(StockEntity::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Stock> findAll() {
        return stockJpa.findAll(Sort.by("id")).stream().map(StockEntity::toDomain).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Stock> findLowStock() {
        return stockJpa.findLowStock().stream().map(StockEntity::toDomain).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Stock> findOutOfStock() {
        return stockJpa.findOutOfStock().stream().map(StockEntity::toDomain).toList();
    }
}
