package org.tchakan.adapters.config.security;

import org.tchakan.domain.model.security.*;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;

/**
 * Utilisateur vu par Spring Security. Ses autorités sont les codes des fonctionnalités de ses profils
 * (ex. GERER_PRODUITS), vérifiés par @PreAuthorize. Tant qu'il doit changer son mot de passe
 * (temporaire ou expiré), il n'a aucune autorité : il peut seulement consulter son profil et le changer.
 */
public class ApplicationUtilisateur implements UserDetails {
    private final Utilisateur utilisateur;
    private final List<SimpleGrantedAuthority> fonctionnalites;
    private final boolean verrouille;

    public ApplicationUtilisateur(Utilisateur utilisateur) {
        LocalDateTime maintenant = LocalDateTime.now();
        this.utilisateur = utilisateur;
        this.verrouille = utilisateur.isVerrouille(maintenant);
        this.fonctionnalites = utilisateur.doitChangerMotDePasse(maintenant) ? List.of()
                : utilisateur.getCodesFonctionnalites().stream().map(SimpleGrantedAuthority::new).toList();
    }

    public Utilisateur getUtilisateur() {
        return utilisateur;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return fonctionnalites;
    }

    @Override
    public String getPassword() {
        return utilisateur.getPassword();
    }

    @Override
    public String getUsername() {
        return utilisateur.getLogin();
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return !verrouille;
    }

    /** L'expiration du mot de passe n'empêche pas la connexion : elle impose de le changer. */
    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return utilisateur.isActif();
    }

    @Override
    public String toString() {
        return "ApplicationUtilisateur{login=" + utilisateur.getLogin() + ", fonctionnalites=" + fonctionnalites + "}";
    }
}
