package org.tchakan.adapters.driver.exception;

/** Corps des réponses d'erreur : message lisible, code HTTP et détails éventuels (champs invalides). */
public record ApiResponse(String message, int status, Object data) {
}
