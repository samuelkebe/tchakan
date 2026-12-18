package org.tchakan.adapters.driver.rest.dto;

import org.tchakan.domain.model.catalog.ProductImage;
import org.tchakan.domain.model.catalog.Produit;
import org.tchakan.domain.model.catalog.ProduitVariant;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.Map;

/**
 * Produit tel que le site public le consomme : variantes disponibles avec leur quantité en stock,
 * photos triées (principale d'abord). Pas de référence interne ni de seuils de stock.
 */
public record PublicProduct(
        Long id,
        String name,
        String slug,
        String description,
        BigDecimal price,
        String categorySlug,
        String categoryName,
        List<String> images,
        List<Variant> variants,
        int stock,
        LocalDateTime createdAt) {

    public record Variant(Long id, String size, String color, BigDecimal price, boolean available, int stock) {
    }

    /** stockByVariant : quantité en stock par id de variante (absente = 0). */
    public static PublicProduct from(Produit p, Map<Long, Integer> stockByVariant) {
        List<Variant> variants = p.getVariants().stream()
                .map(v -> toVariant(v, stockByVariant))
                .toList();
        int stock = variants.stream().filter(Variant::available).mapToInt(Variant::stock).sum();
        List<String> images = p.getImages().stream()
                .sorted(Comparator.comparing((ProductImage i) -> !i.isMain())
                        .thenComparingInt(ProductImage::getDisplayOrder))
                .map(ProductImage::getUrl)
                .toList();
        return new PublicProduct(p.getId(), p.getName(), p.getSlug(), p.getDescription(), p.getPrice(),
                p.getCategory() == null ? null : p.getCategory().getSlug(),
                p.getCategory() == null ? null : p.getCategory().getName(),
                images, variants, stock, p.getCreatedAt());
    }

    private static Variant toVariant(ProduitVariant v, Map<Long, Integer> stockByVariant) {
        int stock = Math.max(0, stockByVariant.getOrDefault(v.getId(), 0));
        return new Variant(v.getId(), v.getSize(), v.getColor(), v.getEffectivePrice(), v.isAvailable(), stock);
    }
}
