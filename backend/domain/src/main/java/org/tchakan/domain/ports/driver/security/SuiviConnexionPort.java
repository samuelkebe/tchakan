package org.tchakan.domain.ports.driver.security;

/**
 * Appelé par l'adaptateur d'authentification (Spring Security) après chaque tentative :
 * remise à zéro ou comptage des échecs, verrouillage, journal des accès.
 */
public interface SuiviConnexionPort {
    void enregistrerConnexionReussie(String login, String adresseIp);

    void enregistrerEchecConnexion(String login, String adresseIp, String motif);
}
