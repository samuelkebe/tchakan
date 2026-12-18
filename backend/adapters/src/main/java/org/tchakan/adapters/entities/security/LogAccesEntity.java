package org.tchakan.adapters.entities.security;

import jakarta.persistence.*;
import lombok.*;
import org.tchakan.domain.model.enums.TypeLog;
import org.tchakan.domain.model.security.LogAcces;

import java.time.LocalDateTime;

/** Journal en ajout seul : pas de date_modification, donc pas d'AuditedEntity. */
@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "journal_acces")
public class LogAccesEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(name = "type_log", nullable = false, length = 20)
    private TypeLog type;

    @Column(name = "libelle", nullable = false, length = 150)
    private String libelle;

    @Column(name = "description", nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "auteur", length = 100)
    private String auteur;

    @Column(name = "adresse_ip", length = 64)
    private String adresseIp;

    @ManyToOne
    @JoinColumn(name = "fonctionnalite_id")
    private FonctionnaliteEntity fonctionnalite;

    @Column(name = "date_creation", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    public static LogAccesEntity toEntity(LogAcces log) {
        return LogAccesEntity.builder()
                .id(log.getId())
                .type(log.getType())
                .libelle(tronquer(log.getLibelle(), 150))
                .description(log.getDescription())
                .auteur(tronquer(log.getAuteur(), 100))
                .adresseIp(tronquer(log.getAdresseIp(), 64))
                .fonctionnalite(log.getFonctionnalite() != null ? FonctionnaliteEntity.toEntity(log.getFonctionnalite()) : null)
                .createdAt(log.getCreatedAt() != null ? log.getCreatedAt() : LocalDateTime.now())
                .build();
    }

    public LogAcces toDomain() {
        return new LogAcces.Builder()
                .id(id)
                .type(type)
                .libelle(libelle)
                .description(description)
                .auteur(auteur)
                .adresseIp(adresseIp)
                .fonctionnalite(fonctionnalite != null ? fonctionnalite.toDomain() : null)
                .createdAt(createdAt)
                .build();
    }

    private static String tronquer(String s, int max) {
        return s == null || s.length() <= max ? s : s.substring(0, max);
    }
}
