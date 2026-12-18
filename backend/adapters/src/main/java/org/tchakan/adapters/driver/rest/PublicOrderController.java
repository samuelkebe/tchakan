package org.tchakan.adapters.driver.rest;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.tchakan.domain.model.order.Order;
import org.tchakan.domain.ports.driver.order.OrderPort;
import org.tchakan.domain.requestmodel.order.WebsiteOrderRequest;

import java.math.BigDecimal;

/**
 * Commandes du site public, sans authentification. La commande est créée « en attente de
 * confirmation » : le stock n'est réservé qu'à sa confirmation dans le back-office.
 */
@RestController
@RequestMapping("/api/v1/public/orders")
@Tag(name = "Site public")
public class PublicOrderController {
    private final OrderPort orderPort;

    public PublicOrderController(OrderPort orderPort) {
        this.orderPort = orderPort;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public WebsiteOrderResponse place(@Valid @RequestBody WebsiteOrderRequest request) {
        Order order = orderPort.placeWebsiteOrder(request);
        return new WebsiteOrderResponse(order.getOrderNumber(), order.getTotalAmount());
    }

    public record WebsiteOrderResponse(String orderNumber, BigDecimal totalAmount) {
    }
}
