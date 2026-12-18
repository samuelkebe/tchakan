package org.tchakan.adapters.entities;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;
import org.tchakan.adapters.entities.shared.AuditedEntity;
import org.tchakan.domain.model.order.Order;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@Entity
@Table(name = "commandes")
public class CommandeEntity extends AuditedEntity {
    @Column(name = "numero", nullable = false, unique = true, length = 50)
    private String numero_commande;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "client_id", nullable = false)
    private ClientEntity client;

    @Enumerated(EnumType.STRING)
    @Column(name = "statut", nullable = false, length = 30)
    private Order.OrderStatus status;

    @Column(name = "montant_total", nullable = false, precision = 12, scale = 2)
    private BigDecimal montant_total;

    @Column(name = "notes_client", columnDefinition = "TEXT")
    private String notes_client;

    @Column(name = "notes_admin", columnDefinition = "TEXT")
    private String notes_admin;

    @Column(name = "date_commande", nullable = false)
    private LocalDateTime date_commande;

    @Column(name = "date_confirmation")
    private LocalDateTime date_confirmation;

    @Column(name = "date_expedition")
    private LocalDateTime date_expedition;

    @Column(name = "date_livraison")
    private LocalDateTime date_livraison;

    @Column(name = "date_annulation")
    private LocalDateTime date_annulation;

    @Column(name = "motif_annulation", columnDefinition = "TEXT")
    private String motif_annulation;

    /** Les lignes appartiennent à la commande : enregistrées et supprimées avec elle. */
    @OneToMany(mappedBy = "commande", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("id")
    @Builder.Default
    private List<LigneCommandeEntity> items = new ArrayList<>();

    public static CommandeEntity toEntity(Order order) {
        CommandeEntity commande = CommandeEntity.builder()
                .id(order.getId())
                .createdAt(order.getCreatedAt())
                .updatedAt(order.getUpdatedAt())
                .numero_commande(order.getOrderNumber())
                .client(order.getCustomer() != null ? ClientEntity.toEntity(order.getCustomer()) : null)
                .status(order.getStatus())
                .montant_total(order.getTotalAmount())
                .notes_client(order.getCustomerNotes())
                .notes_admin(order.getAdminNotes())
                .date_commande(order.getOrderDate() != null ? order.getOrderDate() : LocalDateTime.now())
                .date_confirmation(order.getConfirmedAt())
                .date_expedition(order.getShippedAt())
                .date_livraison(order.getDeliveredAt())
                .date_annulation(order.getCancelledAt())
                .motif_annulation(order.getCancellationReason())
                .build();
        order.getItems().forEach(item -> commande.getItems().add(LigneCommandeEntity.toEntity(item, commande)));
        return commande;
    }

    public Order toDomain() {
        Order order = new Order();
        order.setId(getId());
        order.setCreatedAt(getCreatedAt());
        order.setUpdatedAt(getUpdatedAt());
        order.setOrderNumber(numero_commande);
        order.setCustomer(client != null ? client.toDomain() : null);
        order.setStatus(status);
        order.setTotalAmount(montant_total);
        order.setCustomerNotes(notes_client);
        order.setAdminNotes(notes_admin);
        order.setOrderDate(date_commande);
        order.setConfirmedAt(date_confirmation);
        order.setShippedAt(date_expedition);
        order.setDeliveredAt(date_livraison);
        order.setCancelledAt(date_annulation);
        order.setCancellationReason(motif_annulation);
        order.setItems(new ArrayList<>(items.stream().map(LigneCommandeEntity::toDomain).toList()));
        return order;
    }
}
