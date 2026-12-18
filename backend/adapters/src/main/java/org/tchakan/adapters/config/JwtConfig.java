package org.tchakan.adapters.config;

import io.jsonwebtoken.io.DecodingException;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import javax.crypto.SecretKey;

/** Clé de signature des JWT, vérifiée au démarrage (fail fast si absente ou trop courte). */
@Configuration
public class JwtConfig {

    @Bean
    public SecretKey jwtSigningKey(@Value("${security.jwt.secret-key:}") String secretKey) {
        if (secretKey == null || secretKey.isBlank()) {
            throw new IllegalStateException(
                    "JWT_SECRET_KEY manquante : générez-la avec « openssl rand -base64 48 »");
        }
        byte[] bytes;
        try {
            bytes = Decoders.BASE64.decode(secretKey.trim());
        } catch (DecodingException e) {
            throw new IllegalStateException("JWT_SECRET_KEY doit être encodée en Base64", e);
        }
        if (bytes.length < 32) {
            throw new IllegalStateException("JWT_SECRET_KEY doit faire au moins 32 octets (256 bits)");
        }
        return Keys.hmacShaKeyFor(bytes);
    }
}
