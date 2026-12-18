package org.tchakan.domain.model.enums;

import java.util.List;

public enum Genre {
    FEMININ,
    MASCULIN;

    public static List<Genre> getList() {
        return List.of(Genre.values());
    }

}
