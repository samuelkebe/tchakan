package org.tchakan.domain.ports.driven.inventory;

import org.tchakan.domain.model.inventory.Stock;

import java.util.List;
import java.util.Optional;

public interface StockRepository {
    Stock save(Stock stock);

    Optional<Stock> findById(Long id);

    Optional<Stock> findByVariantId(Long variantId);

    List<Stock> findAll();

    List<Stock> findLowStock();

    List<Stock> findOutOfStock();
}
