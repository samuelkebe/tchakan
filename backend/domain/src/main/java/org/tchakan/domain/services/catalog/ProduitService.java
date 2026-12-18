package org.tchakan.domain.services.catalog;

import org.tchakan.domain.ddd.DomainService;
import org.tchakan.domain.exceptions.BadRequestException;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.model.catalog.Categorie;
import org.tchakan.domain.model.catalog.ProductImage;
import org.tchakan.domain.model.catalog.Produit;
import org.tchakan.domain.model.catalog.ProduitVariant;
import org.tchakan.domain.ports.driven.catalog.ProduitImageRepo;
import org.tchakan.domain.ports.driven.catalog.ProduitVariantRepository;
import org.tchakan.domain.requestmodel.catalog.CreateProductRequest;
import org.tchakan.domain.requestmodel.catalog.UpdateProductRequest;
import org.tchakan.domain.model.inventory.Stock;
import org.tchakan.domain.model.inventory.StockMovement;
import org.tchakan.domain.model.shared.Slugs;
import org.tchakan.domain.ports.driven.catalog.CategorieRepo;
import org.tchakan.domain.ports.driven.catalog.ProduitRepo;
import org.tchakan.domain.ports.driven.inventory.StockRepository;
import org.tchakan.domain.ports.driven.order.OrderItemRepository;
import org.tchakan.domain.ports.driven.recipients.CloudinaryPort;
import org.tchakan.domain.ports.driver.catalog.ProduitPort;
import org.tchakan.domain.ports.driver.inventory.StockMovementPort;
import org.tchakan.domain.requestmodel.catalog.VariantRequest;
import org.tchakan.domain.requestmodel.inventory.StockMovementRequest;

import java.util.List;
import java.util.Objects;

@DomainService
public class ProduitService implements ProduitPort {
    private final ProduitRepo ProduitRepository;
    private final ProduitVariantRepository variantRepository;
    private final ProduitImageRepo imageRepository;
    private final CategorieRepo categoryRepository;
    private final StockRepository stockRepository;
    private final StockMovementPort stockMovements;
    private final OrderItemRepository orderItemRepository;
    private final CloudinaryPort imageStorage;

    public ProduitService(ProduitRepo ProduitRepository, ProduitVariantRepository variantRepository,
                          ProduitImageRepo imageRepository, CategorieRepo categoryRepository,
                          StockRepository stockRepository, StockMovementPort stockMovements,
                          OrderItemRepository orderItemRepository, CloudinaryPort imageStorage) {
        this.ProduitRepository = ProduitRepository;
        this.variantRepository = variantRepository;
        this.imageRepository = imageRepository;
        this.categoryRepository = categoryRepository;
        this.stockRepository = stockRepository;
        this.stockMovements = stockMovements;
        this.orderItemRepository = orderItemRepository;
        this.imageStorage = imageStorage;
    }

    @Override
    public Produit createProduit(CreateProductRequest request) {
        String slug = request.slug() != null ? request.slug() : Slugs.slugify(request.name());
        if (slug.isEmpty()) {
            throw new BadRequestException("Impossible de déduire un slug de ce nom");
        }
        if (ProduitRepository.existsBySlug(slug)) {
            throw new BadRequestException("Un produit utilise déjà le slug « " + slug + " »");
        }
        if (request.reference() != null && ProduitRepository.existsByReference(request.reference())) {
            throw new BadRequestException("La référence « " + request.reference() + " » est déjà utilisée");
        }

        Produit Produit = new Produit();
        Produit.setName(request.name().trim());
        Produit.setSlug(slug);
        Produit.setDescription(request.description());
        Produit.setPrice(request.price());
        Produit.setReference(request.reference());
        Produit.setAvailable(request.available() == null || request.available());
        Produit.setCategory(findCategory(request.categoryId()));
        Produit saved = ProduitRepository.save(Produit);

        List<VariantRequest> variants = request.variants() == null || request.variants().isEmpty()
                ? List.of(new VariantRequest(null, null, null, null, true, 0, null))
                : request.variants();
        for (VariantRequest v : variants) {
            addVariant(saved.getId(), v);
        }
        return getProduitById(saved.getId());
    }

    @Override
    public Produit updateProduit(Long id, UpdateProductRequest request) {
        Produit Produit = getProduitById(id);
        if (request.name() != null) {
            Produit.setName(request.name().trim());
        }
        if (request.slug() != null && !request.slug().equals(Produit.getSlug())) {
            if (ProduitRepository.existsBySlug(request.slug())) {
                throw new BadRequestException("Un produit utilise déjà le slug « " + request.slug() + " »");
            }
            Produit.setSlug(request.slug());
        }
        if (request.reference() != null && !request.reference().equals(Produit.getReference())) {
            if (ProduitRepository.existsByReference(request.reference())) {
                throw new BadRequestException("La référence « " + request.reference() + " » est déjà utilisée");
            }
            Produit.setReference(request.reference());
        }
        if (request.description() != null) {
            Produit.setDescription(request.description());
        }
        if (request.price() != null) {
            Produit.setPrice(request.price());
        }
        if (request.categoryId() != null) {
            Produit.setCategory(findCategory(request.categoryId()));
        }
        if (request.available() != null) {
            Produit.setAvailable(request.available());
        }
        ProduitRepository.save(Produit);
        return getProduitById(id);
    }

    @Override
    public void deleteProduit(Long id) {
        Produit Produit = getProduitById(id);
        if (orderItemRepository.existsByProductId(id)) {
            throw new BadRequestException(
                    "Ce produit figure dans des commandes : rendez-le indisponible plutôt que de le supprimer");
        }
        List<String> publicIds = Produit.getImages().stream().map(ProductImage::getPublicId).toList();
        ProduitRepository.deleteById(id);
        publicIds.forEach(imageStorage::delete);
    }

    @Override
    public Produit getProduitById(Long id) {
        return ProduitRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Produit", id));
    }

    @Override
    public Produit getProduitBySlug(String slug) {
        return ProduitRepository.findBySlug(slug)
                .orElseThrow(() -> new EntityNotFoundException("Produit", slug));
    }

    @Override
    public List<Produit> getAllProduits() {
        return ProduitRepository.findAll();
    }

    @Override
    public List<Produit> getProduitsByCategory(Long categoryId) {
        return ProduitRepository.findByCategoryId(categoryId);
    }

    @Override
    public List<Produit> getAvailableProduits() {
        return ProduitRepository.findAvailable();
    }

    @Override
    public ProduitVariant addVariant(Long ProduitId, VariantRequest request) {
        Produit Produit = getProduitById(ProduitId);
        String size = blankToNull(request.size());
        String color = blankToNull(request.color());
        boolean duplicate = Produit.getVariants().stream()
                .anyMatch(v -> Objects.equals(v.getSize(), size) && Objects.equals(v.getColor(), color));
        if (duplicate) {
            throw new BadRequestException("Cette combinaison couleur / taille existe déjà pour ce produit");
        }
        if (request.reference() != null && variantRepository.existsByReference(request.reference())) {
            throw new BadRequestException("La référence « " + request.reference() + " » est déjà utilisée");
        }

        ProduitVariant variant = new ProduitVariant();
        variant.setProductId(ProduitId);
        variant.setSize(size);
        variant.setColor(color);
        variant.setReference(request.reference());
        variant.setPriceOverride(request.priceOverride());
        variant.setAvailable(request.available() == null || request.available());
        ProduitVariant saved = variantRepository.save(variant);

        Stock stock = new Stock();
        stock.setVariant(saved);
        stock.setQuantity(0);
        if (request.lowStockThreshold() != null) {
            stock.setLowStockThreshold(request.lowStockThreshold());
        }
        stockRepository.save(stock);

        int initialStock = request.initialStock() != null ? request.initialStock() : 0;
        if (initialStock > 0) {
            stockMovements.createMovement(new StockMovementRequest(
                    saved.getId(), StockMovement.MovementType.IN, initialStock, "Stock initial", null));
        }
        return saved;
    }

    @Override
    public ProduitVariant updateVariant(Long variantId, VariantRequest request) {
        ProduitVariant variant = variantRepository.findById(variantId)
                .orElseThrow(() -> new EntityNotFoundException("Variante", variantId));
        if (request.size() != null) {
            variant.setSize(blankToNull(request.size()));
        }
        if (request.color() != null) {
            variant.setColor(blankToNull(request.color()));
        }
        boolean duplicate = variantRepository.findByProductId(variant.getProductId()).stream()
                .anyMatch(v -> !v.getId().equals(variantId)
                        && Objects.equals(v.getSize(), variant.getSize())
                        && Objects.equals(v.getColor(), variant.getColor()));
        if (duplicate) {
            throw new BadRequestException("Cette combinaison couleur / taille existe déjà pour ce produit");
        }
        if (request.reference() != null && !request.reference().equals(variant.getReference())) {
            if (variantRepository.existsByReference(request.reference())) {
                throw new BadRequestException("La référence « " + request.reference() + " » est déjà utilisée");
            }
            variant.setReference(request.reference());
        }
        if (request.priceOverride() != null) {
            variant.setPriceOverride(request.priceOverride());
        }
        if (request.available() != null) {
            variant.setAvailable(request.available());
        }
        ProduitVariant saved = variantRepository.save(variant);

        if (request.lowStockThreshold() != null) {
            stockRepository.findByVariantId(variantId).ifPresent(stock -> {
                stock.setLowStockThreshold(request.lowStockThreshold());
                stockRepository.save(stock);
            });
        }
        return saved;
    }

    @Override
    public void deleteVariant(Long variantId) {
        ProduitVariant variant = variantRepository.findById(variantId)
                .orElseThrow(() -> new EntityNotFoundException("Variante", variantId));
        if (orderItemRepository.existsByVariantId(variantId)) {
            throw new BadRequestException(
                    "Cette variante figure dans des commandes : rendez-la indisponible plutôt que de la supprimer");
        }
        if (variantRepository.findByProductId(variant.getProductId()).size() <= 1) {
            throw new BadRequestException("Un produit doit garder au moins une variante");
        }
        variantRepository.deleteById(variantId);
    }

    private Categorie findCategory(Long categoryId) {
        if (categoryId == null) {
            return null;
        }
        return categoryRepository.findById(categoryId)
                .orElseThrow(() -> new EntityNotFoundException("Catégorie", categoryId));
    }

    private static String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
