package org.tchakan.adapters.config.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

/**
 * Authentifie la requête à partir de l'en-tête « Authorization: Bearer <jeton d'accès> ».
 * Un jeton absent, invalide, expiré ou émis avant un changement de mot de passe laisse la requête
 * anonyme : la configuration de sécurité répond alors 401 sur les routes protégées.
 */
@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    private static final String PREFIX = "Bearer ";

    private final JwtTokenProvider tokenProvider;
    private final ApplicationUtilisateurService userDetailsService;

    public JwtAuthenticationFilter(JwtTokenProvider tokenProvider, ApplicationUtilisateurService userDetailsService) {
        this.tokenProvider = tokenProvider;
        this.userDetailsService = userDetailsService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        String token = extractTokenFromHeader(request);
        if (token != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            tokenProvider.validateAccessToken(token).ifPresent(jeton -> authentifier(jeton, request));
        }
        chain.doFilter(request, response);
    }

    private void authentifier(JwtTokenProvider.JetonValide jeton, HttpServletRequest request) {
        try {
            ApplicationUtilisateur user = userDetailsService.loadUserByUsername(jeton.login());
            if (user.isEnabled() && user.isAccountNonLocked()
                    && JwtTokenProvider.estEmisApresChangementMotDePasse(user.getUtilisateur(), jeton.emisLe())) {
                var auth = UsernamePasswordAuthenticationToken.authenticated(user, null, user.getAuthorities());
                auth.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(auth);
            }
        } catch (UsernameNotFoundException ignored) {
            // Compte supprimé depuis l'émission du jeton : la requête reste anonyme.
        }
    }

    private static String extractTokenFromHeader(HttpServletRequest request) {
        String header = request.getHeader("Authorization");
        return header != null && header.startsWith(PREFIX) ? header.substring(PREFIX.length()).trim() : null;
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        String path = request.getServletPath();
        return path.equals("/api/v1/auth/login") || path.equals("/api/v1/auth/refresh")
                || path.startsWith("/api/v1/public/");
    }
}
