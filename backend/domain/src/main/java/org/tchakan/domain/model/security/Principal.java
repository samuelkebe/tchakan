package org.tchakan.domain.model.security;


import org.tchakan.domain.model.enums.Genre;

public interface Principal {

    Long getId();


    String getEmail();

    String getLogin();

    String getNom();

    String getPrenom();

    Genre getGenre();

    String getTelephone();

    Boolean getStatutActif();


    default String userInfos() {
        return String.format("%s %s (%s)", getNom(), getPrenom(), getEmail());
    }

    default String fullName() {
        return String.format("%s %s", getNom(), getPrenom());
    }

}
