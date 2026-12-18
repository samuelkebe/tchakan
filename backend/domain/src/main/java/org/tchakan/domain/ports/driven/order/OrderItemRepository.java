package org.tchakan.domain.ports.driven.order;

/** Vérifications sur les lignes de commande (les lignes sont enregistrées avec leur commande). */
public interface OrderItemRepository {
    boolean existsByVariantId(Long variantId);

    boolean existsByProductId(Long productId);
}
