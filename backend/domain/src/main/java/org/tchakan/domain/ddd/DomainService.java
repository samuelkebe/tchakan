package org.tchakan.domain.ddd;

import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * Marque un cas d'usage du domaine. Le module adapters enregistre ces classes comme beans
 * et les exécute dans une transaction (voir DomainConfiguration), sans que le domaine
 * dépende de Spring.
 */
@Documented
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
public @interface DomainService {
}
