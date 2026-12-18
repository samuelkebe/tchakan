package org.tchakan.domain.ports.driver.inventory;

import org.tchakan.domain.model.inventory.Stock;
import org.tchakan.domain.requestmodel.inventory.StockSettingsRequest;

import java.util.List;

public interface StockPort {
    Stock getStockByVariant(Long variantId);

    List<Stock> getAllStock();

    List<Stock> getLowStock();

    List<Stock> getOutOfStock();

    /** Modifie le seuil d'alerte et la quantité de réapprovisionnement. */
    Stock updateSettings(Long stockId, StockSettingsRequest request);
}
