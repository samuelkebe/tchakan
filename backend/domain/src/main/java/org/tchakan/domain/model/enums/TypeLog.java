package org.tchakan.domain.model.enums;

import java.util.List;

public enum TypeLog {

    ERREUR, ACCES, INFO;

    List<TypeLog> getAll() {
        return List.of(TypeLog.values());
    }

}
