package org.tchakan.adapters.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** Documentation interactive : /swagger-ui.html */
@Configuration
public class SwaggerConfig {
    private static final String BEARER = "Bearer Authentication";

    @Bean
    public OpenAPI tchakanOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("API TCHAKAN")
                        .description("API REST du back-office TCHAKAN : catalogue, stock, clients, commandes.")
                        .version("1.0.0"))
                .addSecurityItem(new SecurityRequirement().addList(BEARER))
                .components(new Components().addSecuritySchemes(BEARER, new SecurityScheme()
                        .type(SecurityScheme.Type.HTTP)
                        .scheme("bearer")
                        .bearerFormat("JWT")));
    }
}
