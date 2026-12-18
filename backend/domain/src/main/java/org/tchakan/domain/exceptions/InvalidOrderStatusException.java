package org.tchakan.domain.exceptions;

public class InvalidOrderStatusException extends RuntimeException {
    public InvalidOrderStatusException(String message) {
        super(message);
    }

    public InvalidOrderStatusException(Object currentStatus, Object targetStatus) {
        super(String.format("Impossible de passer la commande du statut %s au statut %s", currentStatus, targetStatus));
    }
}
