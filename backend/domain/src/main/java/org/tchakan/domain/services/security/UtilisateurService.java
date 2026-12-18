package org.tchakan.domain.services.security;

import org.tchakan.domain.model.enums.TypeLog;
import org.tchakan.domain.model.security.*;

import org.tchakan.domain.ddd.DomainService;
import org.tchakan.domain.exceptions.BadRequestException;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.exceptions.ForbiddenException;
import org.tchakan.domain.ports.driven.security.LogAccesRepository;
import org.tchakan.domain.ports.driven.security.PasswordHasherPort;
import org.tchakan.domain.ports.driven.security.ProfilAccesRepository;
import org.tchakan.domain.ports.driven.security.StrategieCompteRepository;
import org.tchakan.domain.ports.driven.security.UtilisateurRepository;
import org.tchakan.domain.ports.driver.security.GestionUtilisateursPort;
import org.tchakan.domain.ports.driver.security.SuiviConnexionPort;
import org.tchakan.domain.requestmodel.security.ChangerMotDePasseRequest;
import org.tchakan.domain.requestmodel.security.CreerUtilisateurRequest;
import org.tchakan.domain.requestmodel.security.ModifierUtilisateurRequest;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@DomainService
public class UtilisateurService implements GestionUtilisateursPort, SuiviConnexionPort {
    private static final String ENTITE = "Utilisateur";

    private final UtilisateurRepository utilisateurRepository;
    private final ProfilAccesRepository profilAccesRepository;
    private final StrategieCompteRepository strategieCompteRepository;
    private final LogAccesRepository logAccesRepository;
    private final PasswordHasherPort passwordHasher;

    public UtilisateurService(UtilisateurRepository utilisateurRepository,
                              ProfilAccesRepository profilAccesRepository,
                              StrategieCompteRepository strategieCompteRepository,
                              LogAccesRepository logAccesRepository,
                              PasswordHasherPort passwordHasher) {
        this.utilisateurRepository = utilisateurRepository;
        this.profilAccesRepository = profilAccesRepository;
        this.strategieCompteRepository = strategieCompteRepository;
        this.logAccesRepository = logAccesRepository;
        this.passwordHasher = passwordHasher;
    }

    // ------------------------------------------------------------------ gestion des comptes

    @Override
    public Utilisateur creerUtilisateur(CreerUtilisateurRequest request, String auteur) {
        String login = request.login().trim();
        if (utilisateurRepository.existsByLogin(login)) {
            throw new BadRequestException("Ce login est déjà utilisé");
        }
        if (utilisateurRepository.existsByEmail(request.email().trim())) {
            throw new BadRequestException("Cet e-mail est déjà utilisé");
        }
        Set<ProfilAcces> profils = resoudreProfils(request.profils());
        verifierDroitSurProfils(auteur, Set.of(), profils);

        Utilisateur u = new Utilisateur();
        u.setLogin(login);
        u.setEmail(request.email().trim());
        u.setNom(request.nom().trim());
        u.setPrenom(request.prenom().trim());
        u.setTelephone(blankToNull(request.telephone()));
        u.setStatutActif(true);
        u.setProfils(profils);
        StrategieCompte strategie = strategieDe(u);
        verifierConformite(request.motDePasse(), strategie);
        u.definirMotDePasse(passwordHasher.hash(request.motDePasse()), strategie, true, LocalDateTime.now());

        Utilisateur cree = utilisateurRepository.save(u);
        journaliser(TypeLog.INFO, "Création d'utilisateur",
                "%s a créé le compte %s".formatted(auteur, login), auteur);
        return cree;
    }

    @Override
    public Utilisateur modifierUtilisateur(Long id, ModifierUtilisateurRequest request, String auteur) {
        Utilisateur u = getUtilisateur(id);
        boolean estLuiMeme = u.getLogin().equals(auteur);
        boolean etaitSuperAdminActif = u.isSuperAdminActif();
        if (etaitSuperAdminActif) {
            exigerSuperAdmin(auteur, "modifier un super-administrateur");
        }

        if (request.email() != null && !request.email().trim().equalsIgnoreCase(u.getEmail())) {
            if (utilisateurRepository.existsByEmail(request.email().trim())) {
                throw new BadRequestException("Cet e-mail est déjà utilisé");
            }
            u.setEmail(request.email().trim());
        }
        if (request.nom() != null) {
            u.setNom(request.nom().trim());
        }
        if (request.prenom() != null) {
            u.setPrenom(request.prenom().trim());
        }
        if (request.telephone() != null) {
            u.setTelephone(blankToNull(request.telephone()));
        }
        if (request.actif() != null) {
            if (estLuiMeme && !request.actif()) {
                throw new BadRequestException("Vous ne pouvez pas désactiver votre propre compte");
            }
            u.setStatutActif(request.actif());
        }
        if (request.profils() != null) {
            if (request.profils().isEmpty()) {
                throw new BadRequestException("Un utilisateur doit avoir au moins un profil");
            }
            Set<ProfilAcces> nouveaux = resoudreProfils(request.profils());
            verifierDroitSurProfils(auteur, u.getProfils(), nouveaux);
            u.setProfils(nouveaux);
        }
        if (etaitSuperAdminActif && !u.isSuperAdminActif()) {
            verifierAutreSuperAdminActif(u.getId());
        }
        Utilisateur modifie = utilisateurRepository.save(u);
        journaliser(TypeLog.INFO, "Modification d'utilisateur",
                "%s a modifié le compte %s".formatted(auteur, u.getLogin()), auteur);
        return modifie;
    }

    @Override
    public void supprimerUtilisateur(Long id, String auteur) {
        Utilisateur u = getUtilisateur(id);
        if (u.getLogin().equals(auteur)) {
            throw new BadRequestException("Vous ne pouvez pas supprimer votre propre compte");
        }
        if (u.hasProfil(ProfilAcces.SUPER_ADMIN)) {
            exigerSuperAdmin(auteur, "supprimer un super-administrateur");
        }
        if (u.isSuperAdminActif()) {
            verifierAutreSuperAdminActif(u.getId());
        }
        utilisateurRepository.deleteById(id);
        journaliser(TypeLog.INFO, "Suppression d'utilisateur",
                "%s a supprimé le compte %s".formatted(auteur, u.getLogin()), auteur);
    }

    @Override
    public Utilisateur getUtilisateur(Long id) {
        return utilisateurRepository.findById(id).orElseThrow(() -> new EntityNotFoundException(ENTITE, id));
    }

    @Override
    public Utilisateur getUtilisateurParLogin(String login) {
        return utilisateurRepository.findByLogin(login).orElseThrow(() -> new EntityNotFoundException(ENTITE, login));
    }

    @Override
    public List<Utilisateur> getUtilisateurs() {
        return utilisateurRepository.findAll();
    }

    @Override
    public Utilisateur deverrouiller(Long id, String auteur) {
        Utilisateur u = getUtilisateur(id);
        u.deverrouiller();
        Utilisateur modifie = utilisateurRepository.save(u);
        journaliser(TypeLog.INFO, "Déverrouillage",
                "%s a déverrouillé le compte %s".formatted(auteur, u.getLogin()), auteur);
        return modifie;
    }

    @Override
    public Utilisateur reinitialiserMotDePasse(Long id, String nouveauMotDePasse, String auteur) {
        Utilisateur u = getUtilisateur(id);
        if (u.hasProfil(ProfilAcces.SUPER_ADMIN)) {
            exigerSuperAdmin(auteur, "réinitialiser le mot de passe d'un super-administrateur");
        }
        StrategieCompte strategie = strategieDe(u);
        verifierConformite(nouveauMotDePasse, strategie);
        u.definirMotDePasse(passwordHasher.hash(nouveauMotDePasse), strategie, true, LocalDateTime.now());
        u.deverrouiller();
        Utilisateur modifie = utilisateurRepository.save(u);
        journaliser(TypeLog.INFO, "Réinitialisation du mot de passe",
                "%s a réinitialisé le mot de passe de %s".formatted(auteur, u.getLogin()), auteur);
        return modifie;
    }

    @Override
    public Utilisateur changerMotDePasse(String login, ChangerMotDePasseRequest request, String adresseIp) {
        Utilisateur u = getUtilisateurParLogin(login);
        if (!passwordHasher.matches(request.ancienMotDePasse(), u.getPassword())) {
            throw new BadRequestException("L'ancien mot de passe est incorrect");
        }
        if (!request.nouveauMotDePasse().equals(request.confirmation())) {
            throw new BadRequestException("Le nouveau mot de passe et sa confirmation sont différents");
        }
        if (request.nouveauMotDePasse().equals(request.ancienMotDePasse())) {
            throw new BadRequestException("Le nouveau mot de passe doit être différent de l'ancien");
        }
        StrategieCompte strategie = strategieDe(u);
        verifierConformite(request.nouveauMotDePasse(), strategie);
        u.definirMotDePasse(passwordHasher.hash(request.nouveauMotDePasse()), strategie, false, LocalDateTime.now());
        Utilisateur modifie = utilisateurRepository.save(u);
        logAccesRepository.save(LogAcces.of(TypeLog.INFO, "Changement de mot de passe",
                "%s a changé son mot de passe".formatted(login), login, adresseIp));
        return modifie;
    }

    @Override
    public boolean creerSuperAdminInitialSiAucun(String login, String motDePasse, String email) {
        if (utilisateurRepository.count() > 0) {
            return false;
        }
        ProfilAcces superAdmin = profilAccesRepository.findByCode(ProfilAcces.SUPER_ADMIN)
                .orElseThrow(() -> new IllegalStateException("Profil SUPER_ADMIN absent : migrations non appliquées ?"));
        Utilisateur u = new Utilisateur();
        u.setLogin(login);
        u.setEmail(email);
        u.setNom("Admin");
        u.setPrenom("Super");
        u.setStatutActif(true);
        u.setProfils(new HashSet<>(Set.of(superAdmin)));
        StrategieCompte strategie = strategieDe(u);
        List<String> erreurs = strategie.verifier(motDePasse);
        if (!erreurs.isEmpty()) {
            throw new BadRequestException("ADMIN_INITIAL_PASSWORD non conforme : " + String.join(", ", erreurs));
        }
        u.definirMotDePasse(passwordHasher.hash(motDePasse), strategie, false, LocalDateTime.now());
        utilisateurRepository.save(u);
        journaliser(TypeLog.INFO, "Création du super-administrateur initial",
                "Compte %s créé au démarrage".formatted(login), "systeme");
        return true;
    }

    // ------------------------------------------------------------------ suivi des connexions

    @Override
    public void enregistrerConnexionReussie(String login, String adresseIp) {
        utilisateurRepository.findByLogin(login).ifPresent(u -> {
            u.enregistrerConnexionReussie(LocalDateTime.now());
            utilisateurRepository.save(u);
        });
        logAccesRepository.save(LogAcces.of(TypeLog.ACCES, "Connexion réussie",
                "Connexion réussie de %s".formatted(login), login, adresseIp));
    }

    @Override
    public void enregistrerEchecConnexion(String login, String adresseIp, String motif) {
        String auteur = login == null ? null : login.substring(0, Math.min(login.length(), 100));
        logAccesRepository.save(LogAcces.of(TypeLog.ERREUR, "Échec de connexion",
                "Échec de connexion pour « %s » : %s".formatted(auteur, motif), auteur, adresseIp));
        utilisateurRepository.findByLogin(login).ifPresent(u -> {
            boolean verrouille = u.enregistrerEchecConnexion(strategieDe(u), LocalDateTime.now());
            utilisateurRepository.save(u);
            if (verrouille) {
                logAccesRepository.save(LogAcces.of(TypeLog.ERREUR, "Compte verrouillé",
                        "Compte %s verrouillé après %d échecs".formatted(login, u.getNbTentativesEchouees()),
                        login, adresseIp));
            }
        });
    }

    // ------------------------------------------------------------------ règles internes

    private StrategieCompte strategieDe(Utilisateur u) {
        return u.getStrategieCompte()
                .or(() -> strategieCompteRepository.findByLibelle(StrategieCompte.DEFAUT))
                .orElseGet(StrategieCompte::new);
    }

    private static void verifierConformite(String motDePasse, StrategieCompte strategie) {
        List<String> erreurs = strategie.verifier(motDePasse);
        if (!erreurs.isEmpty()) {
            throw new BadRequestException("Le mot de passe doit contenir " + String.join(", ", erreurs));
        }
    }

    private Set<ProfilAcces> resoudreProfils(Set<String> codes) {
        Set<ProfilAcces> profils = new HashSet<>();
        for (String code : codes) {
            profils.add(profilAccesRepository.findByCode(code)
                    .orElseThrow(() -> new BadRequestException("Profil inconnu : " + code)));
        }
        return profils;
    }

    /** Seul un super-administrateur peut attribuer ou retirer le profil SUPER_ADMIN (pas d'élévation de droits). */
    private void verifierDroitSurProfils(String auteur, Set<ProfilAcces> avant, Set<ProfilAcces> apres) {
        boolean avantSuper = avant.stream().anyMatch(ProfilAcces::isSuperAdmin);
        boolean apresSuper = apres.stream().anyMatch(ProfilAcces::isSuperAdmin);
        if (avantSuper != apresSuper) {
            exigerSuperAdmin(auteur, "attribuer ou retirer le profil SUPER_ADMIN");
        }
    }

    private void exigerSuperAdmin(String auteur, String action) {
        boolean ok = utilisateurRepository.findByLogin(auteur).map(Utilisateur::isSuperAdminActif).orElse(false);
        if (!ok) {
            throw new ForbiddenException("Seul un super-administrateur peut " + action);
        }
    }

    private void verifierAutreSuperAdminActif(Long exclu) {
        boolean autre = utilisateurRepository.findAll().stream()
                .anyMatch(x -> !x.getId().equals(exclu) && x.isSuperAdminActif());
        if (!autre) {
            throw new BadRequestException("Il doit rester au moins un super-administrateur actif");
        }
    }

    private void journaliser(TypeLog type, String libelle, String description, String auteur) {
        logAccesRepository.save(LogAcces.of(type, libelle, description, auteur, null));
    }

    private static String blankToNull(String s) {
        return s == null || s.isBlank() ? null : s.trim();
    }
}
