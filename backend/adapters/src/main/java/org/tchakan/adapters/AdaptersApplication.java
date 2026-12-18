package org.tchakan.adapters;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/** Point d'entrée de l'API TCHAKAN. Les cas d'usage du domaine sont branchés par DomainConfiguration. */
@SpringBootApplication
public class AdaptersApplication {

    public static void main(String[] args) {
        SpringApplication.run(AdaptersApplication.class, args);
    }
}
