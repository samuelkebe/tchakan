package org.tchakan.adapters.config.security;

import org.tchakan.domain.model.security.*;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.time.Instant;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;
import java.util.Date;
import java.util.Optional;
import java.util.UUID;

/**
 * Émet et vérifie les JWT. Le claim « type » distingue le jeton d'accès (court, envoyé à chaque
 * requête) du jeton de rafraîchissement (long, accepté uniquement par /auth/refresh).
 */
@Component
public class JwtTokenProvider {
    private static final Logger log = LoggerFactory.getLogger(JwtTokenProvider.class);
    static final String ACCESS_TOKEN = "ACCESS_TOKEN";
    static final String REFRESH_TOKEN = "REFRESH_TOKEN";
    private static final String TYPE = "type";
    private static final String ISSUER = "tchakan";
    /** Instant d'émission en millisecondes (iat n'a qu'une précision à la seconde). */
    private static final String EMIS_LE_MS = "emisLeMs";

    /** Contenu utile d'un jeton dont la signature, l'expiration et le type ont été vérifiés. */
    public record JetonValide(String login, Instant emisLe) {
    }

    private final SecretKey signingKey;
    private final long accessTokenMinutes;
    private final long refreshTokenMinutes;

    public JwtTokenProvider(SecretKey jwtSigningKey,
                            @Value("${security.jwt.access-token-expiration-minutes:30}") long accessTokenMinutes,
                            @Value("${security.jwt.refresh-token-expiration-minutes:10080}") long refreshTokenMinutes) {
        this.signingKey = jwtSigningKey;
        this.accessTokenMinutes = accessTokenMinutes;
        this.refreshTokenMinutes = refreshTokenMinutes;
    }

    public String generateAccessToken(Utilisateur utilisateur) {
        return buildToken(utilisateur, accessTokenMinutes, ACCESS_TOKEN);
    }

    public String generateRefreshToken(Utilisateur utilisateur) {
        return buildToken(utilisateur, refreshTokenMinutes, REFRESH_TOKEN);
    }

    public Optional<JetonValide> validateAccessToken(String token) {
        return validateTokenByType(token, ACCESS_TOKEN);
    }

    public Optional<JetonValide> validateRefreshToken(String token) {
        return validateTokenByType(token, REFRESH_TOKEN);
    }

    public long accessTokenValiditySeconds() {
        return accessTokenMinutes * 60;
    }

    /** Un jeton émis avant le dernier changement de mot de passe n'est plus accepté. */
    public static boolean estEmisApresChangementMotDePasse(Utilisateur utilisateur, Instant emisLe) {
        if (utilisateur.getPasswordChangedAt() == null) {
            return true;
        }
        Instant changement = utilisateur.getPasswordChangedAt()
                .atZone(ZoneId.systemDefault()).toInstant().truncatedTo(ChronoUnit.MILLIS);
        return !emisLe.isBefore(changement);
    }

    private String buildToken(Utilisateur utilisateur, long minutes, String type) {
        Instant now = Instant.now();
        return Jwts.builder()
                .id(UUID.randomUUID().toString())
                .issuer(ISSUER)
                .subject(utilisateur.getLogin())
                .claim(TYPE, type)
                .claim(EMIS_LE_MS, now.toEpochMilli())
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plus(minutes, ChronoUnit.MINUTES)))
                .signWith(signingKey)
                .compact();
    }

    private Optional<JetonValide> validateTokenByType(String token, String expectedType) {
        if (token == null || token.isBlank()) {
            return Optional.empty();
        }
        try {
            Claims claims = Jwts.parser().verifyWith(signingKey).requireIssuer(ISSUER).build()
                    .parseSignedClaims(token).getPayload();
            if (!expectedType.equals(claims.get(TYPE, String.class)) || claims.getSubject() == null
                    || claims.getIssuedAt() == null) {
                return Optional.empty();
            }
            Long emisLeMs = claims.get(EMIS_LE_MS, Long.class);
            Instant emisLe = emisLeMs != null ? Instant.ofEpochMilli(emisLeMs) : claims.getIssuedAt().toInstant();
            return Optional.of(new JetonValide(claims.getSubject(), emisLe));
        } catch (JwtException | IllegalArgumentException ex) {
            log.debug("Jeton JWT invalide ou expiré : {}", ex.getMessage());
            return Optional.empty();
        }
    }
}
