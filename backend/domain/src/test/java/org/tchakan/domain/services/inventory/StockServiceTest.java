package org.tchakan.domain.services.inventory;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.tchakan.domain.exceptions.InsufficientStockException;
import org.tchakan.domain.model.catalog.ProduitVariant;
import org.tchakan.domain.model.inventory.Stock;
import org.tchakan.domain.model.inventory.StockMovement;
import org.tchakan.domain.model.inventory.StockMovement.MovementType;
import org.tchakan.domain.ports.driven.catalog.ProduitVariantRepository;
import org.tchakan.domain.ports.driven.inventory.StockMovementRepository;
import org.tchakan.domain.ports.driven.inventory.StockRepository;
import org.tchakan.domain.requestmodel.inventory.StockMovementRequest;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StockServiceTest {
    @Mock StockRepository stockRepository;
    @Mock StockMovementRepository movementRepository;
    @Mock ProduitVariantRepository variantRepository;

    StockService service;
    Stock stock;

    @BeforeEach
    void setUp() {
        service = new StockService(stockRepository, movementRepository, variantRepository);
        ProduitVariant variant = new ProduitVariant();
        variant.setId(7L);
        variant.setProductName("Casquette Vibe");
        variant.setProductPrice(new BigDecimal("10000"));
        stock = new Stock();
        stock.setVariant(variant);
        stock.setQuantity(10);
        when(variantRepository.findById(7L)).thenReturn(Optional.of(variant));
        when(stockRepository.findByVariantId(7L)).thenReturn(Optional.of(stock));
    }

    @Test
    void outMovementDecrementsStockAndRecordsNegativeQuantity() {
        when(movementRepository.save(any())).thenAnswer(i -> i.getArgument(0));

        StockMovement m = service.createMovement(new StockMovementRequest(7L, MovementType.OUT, 3, null, null));

        assertEquals(7, stock.getQuantity());
        assertEquals(-3, m.getQuantity());
    }

    @Test
    void adjustmentSetsQuantityAndRecordsTheDifference() {
        when(movementRepository.save(any())).thenAnswer(i -> i.getArgument(0));

        StockMovement m = service.createMovement(new StockMovementRequest(7L, MovementType.ADJUSTMENT, 4, "Inventaire", null));

        assertEquals(4, stock.getQuantity());
        assertEquals(-6, m.getQuantity());
    }

    @Test
    void outMovementBeyondStockIsRejectedWithoutSaving() {
        assertThrows(InsufficientStockException.class,
                () -> service.createMovement(new StockMovementRequest(7L, MovementType.OUT, 11, null, null)));
        verify(stockRepository, never()).save(any());
        verify(movementRepository, never()).save(any());
    }
}
