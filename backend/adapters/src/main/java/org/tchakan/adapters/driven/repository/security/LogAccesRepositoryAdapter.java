package org.tchakan.adapters.driven.repository.security;

import org.tchakan.domain.model.enums.TypeLog;
import org.tchakan.domain.model.security.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.tchakan.adapters.entities.security.LogAccesEntity;
import org.tchakan.domain.ports.driven.security.LogAccesRepository;
import org.tchakan.domain.responsemodel.shared.PagedResponse;

import java.time.LocalDateTime;

@Repository
@Transactional
public class LogAccesRepositoryAdapter implements LogAccesRepository {
    private final LogAccesJpaRepository logJpa;

    public LogAccesRepositoryAdapter(LogAccesJpaRepository logJpa) {
        this.logJpa = logJpa;
    }

    @Override
    public LogAcces save(LogAcces l) {
        return logJpa.save(LogAccesEntity.toEntity(l)).toDomain();
    }

    @Override
    @Transactional(readOnly = true)
    public PagedResponse<LogAcces> rechercher(String auteur, TypeLog type, LocalDateTime debut, LocalDateTime fin,
                                              int page, int taille) {
        Specification<LogAccesEntity> spec = Specification.where(null);
        if (auteur != null) {
            spec = spec.and((root, q, cb) -> cb.equal(cb.lower(root.get("auteur")), auteur.toLowerCase()));
        }
        if (type != null) {
            spec = spec.and((root, q, cb) -> cb.equal(root.get("type"), type));
        }
        if (debut != null) {
            spec = spec.and((root, q, cb) -> cb.greaterThanOrEqualTo(root.get("createdAt"), debut));
        }
        if (fin != null) {
            spec = spec.and((root, q, cb) -> cb.lessThanOrEqualTo(root.get("createdAt"), fin));
        }
        Page<LogAccesEntity> resultat = logJpa.findAll(spec,
                PageRequest.of(page, taille, Sort.by(Sort.Direction.DESC, "createdAt", "id")));
        return PagedResponse.of(resultat.getContent().stream().map(LogAccesEntity::toDomain).toList(),
                page, taille, resultat.getTotalElements());
    }

}
