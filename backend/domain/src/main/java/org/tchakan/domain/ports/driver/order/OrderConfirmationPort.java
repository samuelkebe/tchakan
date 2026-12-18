package org.tchakan.domain.ports.driver.order;

import org.tchakan.domain.model.order.Order;

public interface OrderConfirmationPort {
    /** Confirme la commande (validée avec le client sur WhatsApp) et décompte le stock. */
    Order confirmOrder(Long orderId);

    /** Remet une commande confirmée (non expédiée) en attente et réintègre le stock. */
    Order revertOrderConfirmation(Long orderId);
}
