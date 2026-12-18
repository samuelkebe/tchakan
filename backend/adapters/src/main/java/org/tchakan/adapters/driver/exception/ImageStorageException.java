package org.tchakan.adapters.driver.exception;

/** Hébergeur d'images indisponible ou non configuré (répond 503). */
public class ImageStorageException extends RuntimeException {
    public ImageStorageException(String message, Throwable cause) {
        super(message, cause);
    }
}
