package org.tchakan.adapters.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;
import org.tchakan.domain.exceptions.BadRequestException;
import org.tchakan.domain.ports.driver.security.GestionUtilisateursPort;

/**
 * Crée le premier super-administrateur au démarrage si aucun utilisateur n'existe, à partir de
 * ADMIN_INITIAL_LOGIN / ADMIN_INITIAL_PASSWORD / ADMIN_INITIAL_EMAIL. Aucun mot de passe
 * n'est donc écrit dans le dépôt ni dans les migrations.
 */
@Component
public class AdminBootstrap implements ApplicationRunner {
    private static final Logger log = LoggerFactory.getLogger(AdminBootstrap.class);

    private final GestionUtilisateursPort gestionUtilisateurs;
    private final String login;
    private final String email;
    private final String password;

    public AdminBootstrap(GestionUtilisateursPort gestionUtilisateurs,
                          @Value("${tchakan.admin-initial.login:admin}") String login,
                          @Value("${tchakan.admin-initial.email:}") String email,
                          @Value("${tchakan.admin-initial.password:}") String password) {
        this.gestionUtilisateurs = gestionUtilisateurs;
        this.login = login;
        this.email = email;
        this.password = password;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (password.isBlank() || email.isBlank()) {
            if (gestionUtilisateurs.getUtilisateurs().isEmpty()) {
                log.warn("Aucun utilisateur : définissez ADMIN_INITIAL_EMAIL et ADMIN_INITIAL_PASSWORD "
                        + "puis redémarrez pour créer le premier super-administrateur.");
            }
            return;
        }
        try {
            if (gestionUtilisateurs.creerSuperAdminInitialSiAucun(login, password, email)) {
                log.info("Super-administrateur initial « {} » créé.", login);
            }
        } catch (BadRequestException e) {
            log.error("Super-administrateur initial non créé : {}", e.getMessage());
        }
    }
}
