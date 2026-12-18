package org.tchakan.domain.ports.driven.security;

import org.tchakan.domain.model.enums.TypeLog;
import org.tchakan.domain.model.security.*;

import org.tchakan.domain.responsemodel.shared.PagedResponse;

import java.time.LocalDateTime;

public interface LogAccesRepository {
    LogAcces save(LogAcces log);

    /** Recherche paginée, du plus récent au plus ancien ; les critères null sont ignorés. */
    PagedResponse<LogAcces> rechercher(String auteur, TypeLog type, LocalDateTime debut, LocalDateTime fin,
                                       int page, int taille);
}
