package org.tchakan.domain.services.security;

import org.tchakan.domain.model.enums.TypeLog;
import org.tchakan.domain.model.security.*;

import org.tchakan.domain.ddd.DomainService;
import org.tchakan.domain.exceptions.BadRequestException;
import org.tchakan.domain.ports.driven.security.LogAccesRepository;
import org.tchakan.domain.ports.driver.security.JournalAccesPort;
import org.tchakan.domain.responsemodel.shared.PagedResponse;

import java.time.LocalDateTime;

@DomainService
public class JournalAccesService implements JournalAccesPort {
    private static final int TAILLE_MAX = 200;

    private final LogAccesRepository logAccesRepository;

    public JournalAccesService(LogAccesRepository logAccesRepository) {
        this.logAccesRepository = logAccesRepository;
    }

    @Override
    public PagedResponse<LogAcces> rechercher(String auteur, TypeLog type, LocalDateTime debut, LocalDateTime fin,
                                              int page, int taille) {
        if (page < 0 || taille < 1 || taille > TAILLE_MAX) {
            throw new BadRequestException("Pagination invalide (taille entre 1 et " + TAILLE_MAX + ")");
        }
        if (debut != null && fin != null && debut.isAfter(fin)) {
            throw new BadRequestException("La date de début doit précéder la date de fin");
        }
        String filtre = auteur == null || auteur.isBlank() ? null : auteur.trim();
        return logAccesRepository.rechercher(filtre, type, debut, fin, page, taille);
    }
}
