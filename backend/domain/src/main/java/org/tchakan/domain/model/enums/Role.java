package org.tchakan.domain.model.enums;

import java.util.List;

public enum Role {
    USER, ADMIN;

    public static List<Role> roles() {
        return List.of(Role.values());
    }
}
