package org.tchakan.adapters.driver.rest;

import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.tchakan.domain.model.inventory.Stock;
import org.tchakan.domain.model.inventory.StockMovement;
import org.tchakan.domain.ports.driver.inventory.StockMovementPort;
import org.tchakan.domain.ports.driver.inventory.StockPort;
import org.tchakan.domain.requestmodel.inventory.StockMovementRequest;
import org.tchakan.domain.requestmodel.inventory.StockSettingsRequest;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/v1")
public class StockController {
    private final StockPort stockPort;
    private final StockMovementPort movementPort;

    public StockController(StockPort stockPort, StockMovementPort movementPort) {
        this.stockPort = stockPort;
        this.movementPort = movementPort;
    }

    /** filter = low (stock bas) ou out (rupture) ; sans filtre : tout le stock. */
    @GetMapping("/stocks")
    @PreAuthorize("hasAuthority('CONSULTER_STOCK')")
    public List<Stock> list(@RequestParam(required = false) String filter) {
        if ("low".equalsIgnoreCase(filter)) {
            return stockPort.getLowStock();
        }
        if ("out".equalsIgnoreCase(filter)) {
            return stockPort.getOutOfStock();
        }
        return stockPort.getAllStock();
    }

    @GetMapping("/stocks/variant/{variantId}")
    @PreAuthorize("hasAuthority('CONSULTER_STOCK')")
    public Stock byVariant(@PathVariable Long variantId) {
        return stockPort.getStockByVariant(variantId);
    }

    @PutMapping("/stocks/{id}/settings")
    @PreAuthorize("hasAuthority('GERER_STOCK')")
    public Stock updateSettings(@PathVariable Long id, @Valid @RequestBody StockSettingsRequest request) {
        return stockPort.updateSettings(id, request);
    }

    /** Filtrer par variante, par numéro de commande, ou par période (from + to, format ISO). */
    @GetMapping("/stock-movements")
    @PreAuthorize("hasAuthority('CONSULTER_STOCK')")
    public List<StockMovement> movements(
            @RequestParam(required = false) Long variantId,
            @RequestParam(required = false) String orderReference,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime to) {
        if (variantId != null) {
            return movementPort.getMovementsByVariant(variantId);
        }
        if (orderReference != null) {
            return movementPort.getMovementsByOrderReference(orderReference);
        }
        if (from != null && to != null) {
            return movementPort.getMovementsByDateRange(from, to);
        }
        return movementPort.getAllMovements();
    }

    @PostMapping("/stock-movements")
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('GERER_STOCK')")
    public StockMovement createMovement(@Valid @RequestBody StockMovementRequest request) {
        return movementPort.createMovement(request);
    }
}
