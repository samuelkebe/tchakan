package org.tchakan.domain.security;

import org.tchakan.domain.model.security.*;

import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;

class UtilisateurTest {
    private final LocalDateTime maintenant = LocalDateTime.of(2026, 12, 18, 10, 0);

    @Test
    void verrouilleApresLeNombreMaxDechecsPuisSeDeverrouilleSeul() {
        StrategieCompte strategie = new StrategieCompte(); // 5 tentatives, 15 minutes
        Utilisateur u = new Utilisateur();
        for (int i = 0; i < 4; i++) {
            assertThat(u.enregistrerEchecConnexion(strategie, maintenant)).isFalse();
        }
        assertThat(u.enregistrerEchecConnexion(strategie, maintenant)).isTrue();
        assertThat(u.isVerrouille(maintenant.plusMinutes(14))).isTrue();
        assertThat(u.isVerrouille(maintenant.plusMinutes(15))).isFalse();

        // Après expiration, le compteur repart de zéro
        assertThat(u.enregistrerEchecConnexion(strategie, maintenant.plusMinutes(16))).isFalse();
        assertThat(u.getNbTentativesEchouees()).isEqualTo(1);
    }

    @Test
    void verrouillageSansDureeExigeUnDeverrouillageManuel() {
        StrategieCompte strategie = new StrategieCompte();
        strategie.setNbrTentativeEchec(1);
        strategie.setDureeVerrouillageMinutes(0);
        Utilisateur u = new Utilisateur();
        u.enregistrerEchecConnexion(strategie, maintenant);
        assertThat(u.isVerrouille(maintenant.plusYears(5))).isTrue();
        u.deverrouiller();
        assertThat(u.isVerrouille(maintenant)).isFalse();
    }

    @Test
    void motDePasseTemporaireOuExpireRetireLesDroits() {
        StrategieCompte strategie = new StrategieCompte();
        strategie.setDureeValiditePassword(90);
        Utilisateur u = new Utilisateur();
        u.definirMotDePasse("hash", strategie, true, maintenant);
        assertThat(u.doitChangerMotDePasse(maintenant)).isTrue();

        u.definirMotDePasse("hash2", strategie, false, maintenant);
        assertThat(u.doitChangerMotDePasse(maintenant.plusDays(89))).isFalse();
        assertThat(u.doitChangerMotDePasse(maintenant.plusDays(90))).isTrue();
    }

    @Test
    void lesDroitsViennentDesProfilsEtFonctionnalitesActifs() {
        Fonctionnalite lire = fonctionnalite("CONSULTER_PRODUITS", true);
        Fonctionnalite inactive = fonctionnalite("GERER_PRODUITS", false);
        ProfilAcces actif = profil("VENDEUR", true, lire, inactive);
        ProfilAcces desactive = profil("STOCK", false, fonctionnalite("GERER_STOCK", true));
        Utilisateur u = new Utilisateur();
        u.setProfils(Set.of(actif, desactive));
        assertThat(u.getCodesFonctionnalites()).containsExactly("CONSULTER_PRODUITS");
    }

    @Test
    void strategieDeMotDePasse() {
        StrategieCompte s = new StrategieCompte();
        s.setLongueurMinimalePassword(12);
        s.setNbrCaractereSpeciaux(1);
        assertThat(s.verifier("MotDePasse#2026")).isEmpty();
        assertThat(s.verifier("motdepasse")).hasSize(4);
    }

    private static Fonctionnalite fonctionnalite(String code, boolean actif) {
        Fonctionnalite f = new Fonctionnalite();
        f.setCode(code);
        f.setStatutActif(actif);
        return f;
    }

    private static ProfilAcces profil(String code, boolean actif, Fonctionnalite... fonctionnalites) {
        ProfilAcces p = new ProfilAcces();
        p.setCode(code);
        p.setStatutActif(actif);
        p.setFonctionnalites(Set.of(fonctionnalites));
        return p;
    }
}
