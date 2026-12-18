package org.tchakan.adapters.driven.security;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.tchakan.domain.ports.driven.security.PasswordHasherPort;

/** Le domaine hache les mots de passe avec le même PasswordEncoder (BCrypt) que Spring Security. */
@Component
public class PasswordHasherAdapter implements PasswordHasherPort {
    private final PasswordEncoder passwordEncoder;

    public PasswordHasherAdapter(PasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public String hash(String rawPassword) {
        return passwordEncoder.encode(rawPassword);
    }

    @Override
    public boolean matches(String rawPassword, String passwordHash) {
        return rawPassword != null && passwordHash != null && passwordEncoder.matches(rawPassword, passwordHash);
    }
}
