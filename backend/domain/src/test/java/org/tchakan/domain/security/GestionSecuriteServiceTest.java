package org.tchakan.domain.security;

import org.tchakan.domain.model.security.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.tchakan.domain.exceptions.BadRequestException;
import org.tchakan.domain.exceptions.ForbiddenException;
import org.tchakan.domain.ports.driven.security.FonctionnaliteRepository;
import org.tchakan.domain.ports.driven.security.LogAccesRepository;
import org.tchakan.domain.ports.driven.security.PasswordHasherPort;
import org.tchakan.domain.ports.driven.security.ProfilAccesRepository;
import org.tchakan.domain.ports.driven.security.StrategieCompteRepository;
import org.tchakan.domain.ports.driven.security.UtilisateurRepository;
import org.tchakan.domain.requestmodel.security.ModifierUtilisateurRequest;
import org.tchakan.domain.services.GestionSecuriteService;

import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class GestionSecuriteServiceTest {
    @Mock UtilisateurRepository utilisateurRepository;
    @Mock ProfilAccesRepository profilAccesRepository;
    @Mock FonctionnaliteRepository fonctionnaliteRepository;
    @Mock StrategieCompteRepository strategieCompteRepository;
    @Mock LogAccesRepository logAccesRepository;
    @Mock PasswordHasherPort passwordHasher;

    GestionSecuriteService service;
    ProfilAcces superAdmin;
    ProfilAcces consultation;

    @BeforeEach
    void setUp() {
        service = new GestionSecuriteService(utilisateurRepository, profilAccesRepository, fonctionnaliteRepository,
                strategieCompteRepository,
                logAccesRepository, passwordHasher);
        superAdmin = profil(1L, ProfilAcces.SUPER_ADMIN);
        consultation = profil(2L, "CONSULTATION");
        lenient().when(profilAccesRepository.findByCode("SUPER_ADMIN")).thenReturn(Optional.of(superAdmin));
        lenient().when(profilAccesRepository.findByCode("CONSULTATION")).thenReturn(Optional.of(consultation));
    }

    @Test
    void unNonSuperAdminNePeutPasAttribuerLeProfilSuperAdmin() {
        Utilisateur rh = utilisateur(10L, "rh", consultation);
        Utilisateur cible = utilisateur(11L, "cible", consultation);
        when(utilisateurRepository.findById(11L)).thenReturn(Optional.of(cible));
        when(utilisateurRepository.findByLogin("rh")).thenReturn(Optional.of(rh));

        assertThatThrownBy(() -> service.modifierUtilisateur(11L,
                new ModifierUtilisateurRequest(null, null, null, null, null, Set.of("SUPER_ADMIN")), "rh"))
                .isInstanceOf(ForbiddenException.class);
        verify(utilisateurRepository, never()).save(any());
    }

    @Test
    void leDernierSuperAdminActifNePeutPasPerdreSonProfil() {
        Utilisateur admin = utilisateur(1L, "admin", superAdmin);
        Utilisateur autre = utilisateur(2L, "autre", superAdmin);
        when(utilisateurRepository.findById(2L)).thenReturn(Optional.of(autre));
        when(utilisateurRepository.findByLogin("admin")).thenReturn(Optional.of(admin));
        admin.setStatutActif(false); // le seul autre super-admin est désactivé
        when(utilisateurRepository.findAll()).thenReturn(List.of(admin, autre));

        // admin désactivé ne peut plus agir en super-admin
        assertThatThrownBy(() -> service.modifierUtilisateur(2L,
                new ModifierUtilisateurRequest(null, null, null, null, null, Set.of("CONSULTATION")), "admin"))
                .isInstanceOf(ForbiddenException.class);

        admin.setStatutActif(true);
        autre.setProfils(new HashSet<>(Set.of(superAdmin)));
        when(utilisateurRepository.findById(1L)).thenReturn(Optional.of(admin));
        when(utilisateurRepository.findAll()).thenReturn(List.of(admin));
        assertThatThrownBy(() -> service.modifierUtilisateur(1L,
                new ModifierUtilisateurRequest(null, null, null, null, null, Set.of("CONSULTATION")), "admin"))
                .isInstanceOf(BadRequestException.class)
                .hasMessageContaining("au moins un super-administrateur actif");
    }

    private static ProfilAcces profil(Long id, String code) {
        ProfilAcces p = new ProfilAcces();
        p.setId(id);
        p.setCode(code);
        p.setStatutActif(true);
        return p;
    }

    private static Utilisateur utilisateur(Long id, String login, ProfilAcces profil) {
        Utilisateur u = new Utilisateur();
        u.setId(id);
        u.setLogin(login);
        u.setStatutActif(true);
        u.setProfils(new HashSet<>(Set.of(profil)));
        return u;
    }
}
