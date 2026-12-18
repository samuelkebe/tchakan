package org.tchakan.domain.services.inventory;

import org.tchakan.domain.ddd.DomainService;
import org.tchakan.domain.exceptions.BadRequestException;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.model.catalog.ProduitVariant;
import org.tchakan.domain.model.inventory.Stock;
import org.tchakan.domain.model.inventory.StockMovement;
import org.tchakan.domain.ports.driven.catalog.ProduitVariantRepository;
import org.tchakan.domain.ports.driven.inventory.StockMovementRepository;
import org.tchakan.domain.ports.driven.inventory.StockRepository;
import org.tchakan.domain.ports.driver.inventory.StockMovementPort;
import org.tchakan.domain.ports.driver.inventory.StockPort;
import org.tchakan.domain.requestmodel.inventory.StockMovementRequest;
import org.tchakan.domain.requestmodel.inventory.StockSettingsRequest;

import java.time.LocalDateTime;
import java.util.List;

@DomainService
public class StockService implements StockPort, StockMovementPort {
    private final StockRepository stockRepository;
    private final StockMovementRepository movementRepository;
    private final ProduitVariantRepository variantRepository;

    public StockService(StockRepository stockRepository, StockMovementRepository movementRepository,
                        ProduitVariantRepository variantRepository) {
        this.stockRepository = stockRepository;
        this.movementRepository = movementRepository;
        this.variantRepository = variantRepository;
    }

    @Override
    public StockMovement createMovement(StockMovementRequest request) {
        ProduitVariant variant = variantRepository.findById(request.variantId())
                .orElseThrow(() -> new EntityNotFoundException("Variante", request.variantId()));
        Stock stock = stockRepository.findByVariantId(variant.getId()).orElseGet(() -> {
            Stock created = new Stock();
            created.setVariant(variant);
            return created;
        });
        stock.setVariant(variant);

        int quantity = request.quantity();
        int delta = switch (request.type()) {
            case IN, RETURN -> {
                stock.add(quantity);
                yield quantity;
            }
            case OUT -> {
                stock.remove(quantity);
                yield -quantity;
            }
            case ADJUSTMENT -> {
                int difference = quantity - stock.getQuantity();
                stock.setQuantity(quantity);
                yield difference;
            }
        };
        if (delta == 0 && request.type() != StockMovement.MovementType.ADJUSTMENT) {
            throw new BadRequestException("La quantité du mouvement doit être positive");
        }
        stockRepository.save(stock);

        StockMovement movement = new StockMovement();
        movement.setVariant(variant);
        movement.setType(request.type());
        movement.setQuantity(delta);
        movement.setReason(request.reason());
        movement.setOrderReference(request.orderReference());
        movement.setMovementDate(LocalDateTime.now());
        return movementRepository.save(movement);
    }

    @Override
    public Stock getStockByVariant(Long variantId) {
        return stockRepository.findByVariantId(variantId)
                .orElseThrow(() -> new EntityNotFoundException("Stock de la variante", variantId));
    }

    @Override
    public List<Stock> getAllStock() {
        return stockRepository.findAll();
    }

    @Override
    public List<Stock> getLowStock() {
        return stockRepository.findLowStock();
    }

    @Override
    public List<Stock> getOutOfStock() {
        return stockRepository.findOutOfStock();
    }

    @Override
    public Stock updateSettings(Long stockId, StockSettingsRequest request) {
        Stock stock = stockRepository.findById(stockId)
                .orElseThrow(() -> new EntityNotFoundException("Stock", stockId));
        if (request.lowStockThreshold() != null) {
            stock.setLowStockThreshold(request.lowStockThreshold());
        }
        if (request.reorderQuantity() != null) {
            stock.setReorderQuantity(request.reorderQuantity());
        }
        return stockRepository.save(stock);
    }

    @Override
    public List<StockMovement> getMovementsByVariant(Long variantId) {
        return movementRepository.findByVariantId(variantId);
    }

    @Override
    public List<StockMovement> getMovementsByOrderReference(String orderReference) {
        return movementRepository.findByOrderReference(orderReference);
    }

    @Override
    public List<StockMovement> getMovementsByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        if (startDate.isAfter(endDate)) {
            throw new BadRequestException("La date de début doit précéder la date de fin");
        }
        return movementRepository.findByDateRange(startDate, endDate);
    }

    @Override
    public List<StockMovement> getAllMovements() {
        return movementRepository.findAll();
    }
}
