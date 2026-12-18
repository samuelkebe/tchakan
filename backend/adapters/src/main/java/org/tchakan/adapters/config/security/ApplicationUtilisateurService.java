package org.tchakan.adapters.config.security;

import org.tchakan.domain.model.security.*;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.tchakan.domain.ports.driven.security.UtilisateurRepository;

/**
 * Charge l'utilisateur à la connexion et à chaque requête authentifiée : un compte désactivé,
 * verrouillé ou un profil retiré prend effet immédiatement, sans attendre l'expiration du jeton.
 */
@Service
public class ApplicationUtilisateurService implements UserDetailsService {
    private final UtilisateurRepository utilisateurRepository;

    public ApplicationUtilisateurService(UtilisateurRepository utilisateurRepository) {
        this.utilisateurRepository = utilisateurRepository;
    }

    @Override
    public ApplicationUtilisateur loadUserByUsername(String login) {
        return utilisateurRepository.findByLogin(login)
                .map(ApplicationUtilisateur::new)
                .orElseThrow(() -> new UsernameNotFoundException("Utilisateur non trouvé"));
    }
}
