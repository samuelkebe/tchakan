package org.tchakan.domain.requestmodel.order;

import jakarta.validation.constraints.NotNull;
import org.tchakan.domain.model.order.Order.OrderStatus;

public record UpdateOrderStatusRequest(@NotNull OrderStatus status, String adminNotes) {
}
