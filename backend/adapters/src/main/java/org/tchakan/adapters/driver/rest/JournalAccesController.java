package org.tchakan.adapters.driver.rest;

import org.tchakan.domain.model.enums.TypeLog;
import org.tchakan.domain.model.security.*;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.tchakan.domain.ports.driver.security.JournalAccesPort;
import org.tchakan.domain.responsemodel.shared.PagedResponse;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/v1/access-logs")
@PreAuthorize("hasAuthority('CONSULTER_JOURNAL')")
@Tag(name = "Journal des accès")
public class JournalAccesController {
    private final JournalAccesPort journalAcces;

    public JournalAccesController(JournalAccesPort journalAcces) {
        this.journalAcces = journalAcces;
    }

    /** Ex. /api/v1/access-logs?login=admin&type=ECHEC_CONNEXION&from=2026-12-01T00:00:00&page=0&size=50 */
    @GetMapping
    public PagedResponse<LogAcces> search(
            @RequestParam(required = false) String login,
            @RequestParam(required = false) TypeLog type,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime to,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size) {
        return journalAcces.rechercher(login, type, from, to, page, size);
    }
}
