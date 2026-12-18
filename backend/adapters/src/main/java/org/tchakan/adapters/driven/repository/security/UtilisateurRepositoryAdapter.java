package org.tchakan.adapters.driven.repository.security;

import org.tchakan.domain.model.security.*;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.tchakan.adapters.entities.security.UtilisateurEntity;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.ports.driven.security.UtilisateurRepository;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Repository
@Transactional
public class UtilisateurRepositoryAdapter implements UtilisateurRepository {
    private final UtilisateurJpaRepository utilisateurJpa;
    private final ProfilAccesJpaRepository profilJpa;

    public UtilisateurRepositoryAdapter(UtilisateurJpaRepository utilisateurJpa, ProfilAccesJpaRepository profilJpa) {
        this.utilisateurJpa = utilisateurJpa;
        this.profilJpa = profilJpa;
    }

    @Override
    public Utilisateur save(Utilisateur u) {
        return utilisateurJpa.saveAndFlush(UtilisateurEntity.toEntity(u)).toDomain();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Utilisateur> findById(Long id) {
        return utilisateurJpa.findById(id).map(UtilisateurEntity::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Utilisateur> findByLogin(String login) {
        return login == null ? Optional.empty() : utilisateurJpa.findByLogin(login).map(UtilisateurEntity::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Utilisateur> findAll() {
        return utilisateurJpa.findAll(Sort.by("login")).stream().map(UtilisateurEntity::toDomain).toList();
    }

    @Override
    public void deleteById(Long id) {
        utilisateurJpa.deleteById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByLogin(String login) {
        return utilisateurJpa.existsByLogin(login);
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByEmail(String email) {
        return utilisateurJpa.existsByEmailIgnoreCase(email);
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByProfilId(Long profilId) {
        return utilisateurJpa.existsByProfilsId(profilId);
    }

    @Override
    @Transactional(readOnly = true)
    public long count() {
        return utilisateurJpa.count();
    }
}
