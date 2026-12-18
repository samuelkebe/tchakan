package org.tchakan.domain.exceptions;

public class InsufficientStockException extends RuntimeException {
    public InsufficientStockException(String item, int requested, int available) {
        super(String.format("Stock insuffisant pour %s : %d demandé(s), %d disponible(s)", item, requested, available));
    }
}
