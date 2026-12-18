package org.tchakan.adapters;

import com.jayway.jsonpath.JsonPath;
import io.zonky.test.db.postgres.embedded.EmbeddedPostgres;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;

import java.io.IOException;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Démarre l'application complète sur un vrai PostgreSQL embarqué : migrations Flyway,
 * validation du schéma par Hibernate (noms de colonnes en français), sécurité JWT et
 * parcours métier complet (catalogue → client → commande → confirmation → annulation).
 */
@SpringBootTest
@AutoConfigureMockMvc
class ApiIntegrationTest {
    private static final EmbeddedPostgres POSTGRES;
    private static final String ADMIN_PASSWORD = "MotDePasse#2026";

    static {
        try {
            POSTGRES = EmbeddedPostgres.start();
        } catch (IOException e) {
            throw new IllegalStateException(e);
        }
    }

    @DynamicPropertySource
    static void properties(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", () -> POSTGRES.getJdbcUrl("postgres", "postgres"));
        registry.add("spring.datasource.username", () -> "postgres");
        registry.add("spring.datasource.password", () -> "postgres");
        registry.add("security.jwt.secret-key",
                () -> "dGVzdC11bmlxdWVtZW50LWNsZS1qd3QtdGNoYWthbi0zMi1vY3RldHMtbWluaW11bQ==");
        registry.add("tchakan.admin-initial.login", () -> "admin");
        registry.add("tchakan.admin-initial.email", () -> "admin@tchakan.test");
        registry.add("tchakan.admin-initial.password", () -> ADMIN_PASSWORD);
    }

    @AfterAll
    static void stop() throws IOException {
        POSTGRES.close();
    }

    @Autowired MockMvc mvc;
    @Autowired JdbcTemplate jdbc;

    @Test
    void schemaUsesFrenchColumnNames() {
        List<String> columns = jdbc.queryForList(
                "SELECT column_name FROM information_schema.columns WHERE table_name = 'produits' ORDER BY ordinal_position",
                String.class);
        assertThat(columns).containsExactly("id", "nom", "slug", "description", "prix", "categorie_id",
                "reference", "disponible", "date_creation", "date_modification");
    }

    @Test
    void fullOrderLifecycle() throws Exception {
        // Sécurité
        mvc.perform(get("/api/v1/products")).andExpect(status().isUnauthorized());
        mvc.perform(post("/api/v1/auth/login").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"login\":\"admin\",\"motDePasse\":\"mauvais\"}"))
                .andExpect(status().isUnauthorized());
        String token = login("admin", ADMIN_PASSWORD);
        mvc.perform(auth(get("/api/v1/auth/me"), token))
                .andExpect(jsonPath("$.profils[0]").value("SUPER_ADMIN"))
                .andExpect(jsonPath("$.motDePasse").doesNotExist());

        // Catalogue public : les 4 catégories du site
        mvc.perform(get("/api/v1/public/categories"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(4));
        List<Number> ids = JsonPath.read(
                body(mvc.perform(get("/api/v1/public/categories"))), "$[?(@.slug=='casquettes')].id");
        long categoryId = ids.get(0).longValue();

        // Produit avec deux variantes et du stock initial
        String product = body(mvc.perform(auth(post("/api/v1/products"), token).content("""
                {"name":"Casquette Vibe Été","price":10000,"categoryId":%d,
                 "variants":[{"color":"Noir","initialStock":5},{"color":"Vert forêt"}]}
                """.formatted(categoryId))).andExpect(status().isCreated()));
        assertThat((String) JsonPath.read(product, "$.slug")).isEqualTo("casquette-vibe-ete");
        long productId = ((Number) JsonPath.read(product, "$.id")).longValue();
        long variantId = ((Number) JsonPath.read(product, "$.variants[0].id")).longValue();
        assertThat(stock(token, variantId)).isEqualTo(5);

        mvc.perform(get("/api/v1/public/products").param("category", "casquettes"))
                .andExpect(jsonPath("$[0].slug").value("casquette-vibe-ete"))
                .andExpect(jsonPath("$[0].categorySlug").value("casquettes"))
                .andExpect(jsonPath("$[0].stock").value(5))
                .andExpect(jsonPath("$[0].variants[0].stock").value(5));

        // Commande du site public, sans jeton : le client est créé à partir de son téléphone
        mvc.perform(post("/api/v1/public/orders").contentType(MediaType.APPLICATION_JSON).content("""
                {"fullName":"Koffi Yao","phone":"07 11 22 33 44","city":"Abidjan","district":"Yopougon",
                 "items":[{"variantId":%d,"quantity":1}]}
                """.formatted(variantId)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.orderNumber").isNotEmpty())
                .andExpect(jsonPath("$.totalAmount").value(10000.0));

        // Client puis commande : prix relu dans le catalogue
        String customer = body(mvc.perform(auth(post("/api/v1/customers"), token).content("""
                {"name":"Awa Koné","phone":"07 87 00 00 01","city":"Abidjan","district":"Cocody"}
                """)).andExpect(status().isCreated()));
        long customerId = ((Number) JsonPath.read(customer, "$.id")).longValue();
        assertThat((String) JsonPath.read(customer, "$.phone")).isEqualTo("0787000001");

        long orderId = createOrder(token, customerId, variantId, 2);
        mvc.perform(auth(get("/api/v1/orders/" + orderId), token))
                .andExpect(jsonPath("$.totalAmount").value(20000.0))
                .andExpect(jsonPath("$.status").value("PENDING_CONFIRMATION"));

        // Confirmation : le stock est décompté
        mvc.perform(auth(post("/api/v1/orders/" + orderId + "/confirm"), token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("CONFIRMED"));
        assertThat(stock(token, variantId)).isEqualTo(3);
        mvc.perform(auth(post("/api/v1/orders/" + orderId + "/confirm"), token)).andExpect(status().isBadRequest());

        // Stock insuffisant : refus et rien n'est modifié (transaction annulée)
        long bigOrder = createOrder(token, customerId, variantId, 10);
        mvc.perform(auth(post("/api/v1/orders/" + bigOrder + "/confirm"), token)).andExpect(status().isConflict());
        assertThat(stock(token, variantId)).isEqualTo(3);

        // Annulation d'une commande confirmée : retour en stock
        mvc.perform(auth(post("/api/v1/orders/" + orderId + "/cancel"), token).content("{\"reason\":\"Test\"}"))
                .andExpect(jsonPath("$.status").value("CANCELLED"));
        assertThat(stock(token, variantId)).isEqualTo(5);
        mvc.perform(auth(get("/api/v1/stock-movements").param("orderReference",
                        (String) JsonPath.read(body(mvc.perform(auth(get("/api/v1/orders/" + orderId), token))), "$.orderNumber")), token))
                .andExpect(jsonPath("$.length()").value(2));

        // Un produit commandé ne peut pas être supprimé
        mvc.perform(auth(delete("/api/v1/products/" + productId), token)).andExpect(status().isBadRequest());

        // Droits : un compte CONSULTATION lit mais n'écrit pas
        createUser(token, "vendeur", "Temporaire1", "CONSULTATION");
        String staff = changePassword(login("vendeur", "Temporaire1"), "Temporaire1", "Vendeur2026");
        mvc.perform(auth(get("/api/v1/products"), staff)).andExpect(status().isOk());
        mvc.perform(auth(post("/api/v1/products"), staff).content("{\"name\":\"X\",\"price\":1}"))
                .andExpect(status().isForbidden());
        mvc.perform(auth(get("/api/v1/users"), staff)).andExpect(status().isForbidden());
    }

    @Test
    void deletingVariantsAndProductsTakesTheirStockAlong() throws Exception {
        String token = login("admin", ADMIN_PASSWORD);
        String product = body(mvc.perform(auth(post("/api/v1/products"), token).content("""
                {"name":"Hoodie à supprimer","price":25000,
                 "variants":[{"size":"M","initialStock":10},{"size":"L","initialStock":6}]}
                """)).andExpect(status().isCreated()));
        long productId = ((Number) JsonPath.read(product, "$.id")).longValue();
        long variantId = ((Number) JsonPath.read(product, "$.variants[0].id")).longValue();

        // Variante avec stock et mouvement « Stock initial » : supprimée avec eux
        mvc.perform(auth(delete("/api/v1/products/variants/" + variantId), token)).andExpect(status().isNoContent());
        assertThat(jdbc.queryForObject("SELECT count(*) FROM stocks WHERE variante_id = ?", Long.class, variantId)).isZero();

        // Produit entier : variantes, stocks et mouvements suivent
        mvc.perform(auth(delete("/api/v1/products/" + productId), token)).andExpect(status().isNoContent());
        assertThat(jdbc.queryForObject("SELECT count(*) FROM variantes_produit WHERE produit_id = ?", Long.class, productId)).isZero();
    }

    @Test
    void springSecurityAccountRules() throws Exception {
        String admin = login("admin", ADMIN_PASSWORD);

        // Stratégie de mot de passe (DEFAUT : 8 caractères, 1 majuscule, 1 chiffre)
        mvc.perform(auth(post("/api/v1/users"), admin).content(userJson("faible", "abcdefgh", "CONSULTATION")))
                .andExpect(status().isBadRequest());

        // Mot de passe temporaire : connexion possible mais aucun droit avant de le changer
        createUser(admin, "caissier", "Temporaire1", "GESTIONNAIRE");
        String loginBody = body(mvc.perform(post("/api/v1/auth/login").contentType(MediaType.APPLICATION_JSON)
                .content("{\"login\":\"caissier\",\"motDePasse\":\"Temporaire1\"}")).andExpect(status().isOk()));
        assertThat((Boolean) JsonPath.read(loginBody, "$.changementMotDePasseRequis")).isTrue();
        assertThat((String) JsonPath.read(loginBody, "$.pageAccueil")).isEqualTo("/admin");
        String temporaire = JsonPath.read(loginBody, "$.accessToken");
        mvc.perform(auth(get("/api/v1/orders"), temporaire)).andExpect(status().isForbidden());
        mvc.perform(auth(get("/api/v1/auth/me"), temporaire)).andExpect(status().isOk());

        // Changement de mot de passe : nouveaux jetons, les anciens sont révoqués
        String caissier = changePassword(temporaire, "Temporaire1", "Caissier2026");
        mvc.perform(auth(get("/api/v1/auth/me"), temporaire)).andExpect(status().isUnauthorized());
        mvc.perform(auth(get("/api/v1/orders"), caissier)).andExpect(status().isOk());

        // Verrouillage après 5 échecs, même avec le bon mot de passe ensuite
        for (int i = 0; i < 5; i++) {
            mvc.perform(post("/api/v1/auth/login").contentType(MediaType.APPLICATION_JSON)
                            .content("{\"login\":\"caissier\",\"motDePasse\":\"Mauvais%d\"}".formatted(i)))
                    .andExpect(status().isUnauthorized())
                    .andExpect(jsonPath("$.message").value("Identifiants incorrects."));
        }
        mvc.perform(post("/api/v1/auth/login").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"login\":\"caissier\",\"motDePasse\":\"Caissier2026\"}"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message").value(org.hamcrest.Matchers.containsString("verrouillé")));
        mvc.perform(auth(get("/api/v1/orders"), caissier)).andExpect(status().isUnauthorized());
        long caissierId = userId(admin, "caissier");
        mvc.perform(auth(get("/api/v1/users/" + caissierId), admin)).andExpect(jsonPath("$.verrouille").value(true));
        mvc.perform(auth(post("/api/v1/users/" + caissierId + "/unlock"), admin)).andExpect(status().isOk());
        login("caissier", "Caissier2026");

        // Journal des accès
        mvc.perform(auth(get("/api/v1/access-logs").param("type", "ERREUR").param("login", "caissier"), admin))
                .andExpect(jsonPath("$.content[?(@.libelle == 'Compte verrouillé')]").isNotEmpty());
        mvc.perform(auth(get("/api/v1/access-logs"), caissier)).andExpect(status().isForbidden());

        // Pas d'élévation de droits : gérer les utilisateurs ne permet pas de créer un super-administrateur
        mvc.perform(auth(post("/api/v1/access-profiles"), admin).content("""
                {"code":"RH","libelle":"Ressources humaines","fonctionnalites":["GERER_UTILISATEURS"]}
                """)).andExpect(status().isCreated());
        mvc.perform(auth(put("/api/v1/access-profiles/" + profileId(admin, "SUPER_ADMIN")), admin).content("""
                {"code":"SUPER_ADMIN","libelle":"X","fonctionnalites":["CONSULTER_PRODUITS"]}
                """)).andExpect(status().isBadRequest());
        createUser(admin, "drh", "Temporaire1", "RH");
        String rh = changePassword(login("drh", "Temporaire1"), "Temporaire1", "RessHum2026");
        mvc.perform(auth(post("/api/v1/users"), rh).content(userJson("pirate", "Temporaire1", "SUPER_ADMIN")))
                .andExpect(status().isForbidden());
        mvc.perform(auth(post("/api/v1/users/" + userId(admin, "admin") + "/reset-password"), rh)
                        .content("{\"nouveauMotDePasse\":\"Piratage#2026\"}"))
                .andExpect(status().isForbidden());
        mvc.perform(auth(post("/api/v1/users"), rh).content(userJson("stagiaire", "Temporaire1", "CONSULTATION")))
                .andExpect(status().isCreated());
    }

    private void createUser(String token, String login, String password, String profile) throws Exception {
        mvc.perform(auth(post("/api/v1/users"), token).content(userJson(login, password, profile)))
                .andExpect(status().isCreated());
    }

    private static String userJson(String login, String password, String profile) {
        return """
                {"login":"%s","motDePasse":"%s","email":"%s@tchakan.test",
                 "nom":"Kouassi","prenom":"Jean","profils":["%s"]}
                """.formatted(login, password, login, profile);
    }

    private String changePassword(String token, String oldPassword, String newPassword) throws Exception {
        String response = body(mvc.perform(auth(post("/api/v1/auth/change-password"), token).content("""
                {"ancienMotDePasse":"%s","nouveauMotDePasse":"%s","confirmation":"%s"}
                """.formatted(oldPassword, newPassword, newPassword))).andExpect(status().isOk()));
        assertThat((Boolean) JsonPath.read(response, "$.changementMotDePasseRequis")).isFalse();
        return JsonPath.read(response, "$.accessToken");
    }

    private long userId(String token, String login) throws Exception {
        List<Number> ids = JsonPath.read(body(mvc.perform(auth(get("/api/v1/users"), token))),
                "$[?(@.login=='%s')].id".formatted(login));
        return ids.get(0).longValue();
    }

    private long profileId(String token, String code) throws Exception {
        List<Number> ids = JsonPath.read(body(mvc.perform(auth(get("/api/v1/access-profiles"), token))),
                "$[?(@.code=='%s')].id".formatted(code));
        return ids.get(0).longValue();
    }

    private long createOrder(String token, long customerId, long variantId, int quantity) throws Exception {
        String order = body(mvc.perform(auth(post("/api/v1/orders"), token).content("""
                {"customerId":%d,"items":[{"variantId":%d,"quantity":%d}]}
                """.formatted(customerId, variantId, quantity))).andExpect(status().isCreated()));
        return ((Number) JsonPath.read(order, "$.id")).longValue();
    }

    private int stock(String token, long variantId) throws Exception {
        return JsonPath.read(body(mvc.perform(auth(get("/api/v1/stocks/variant/" + variantId), token))), "$.quantity");
    }

    private String login(String username, String password) throws Exception {
        String response = body(mvc.perform(post("/api/v1/auth/login").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"login\":\"%s\",\"motDePasse\":\"%s\"}".formatted(username, password)))
                .andExpect(status().isOk()));
        return JsonPath.read(response, "$.accessToken");
    }

    private static MockHttpServletRequestBuilder auth(MockHttpServletRequestBuilder request, String token) {
        return request.header("Authorization", "Bearer " + token).contentType(MediaType.APPLICATION_JSON);
    }

    private static String body(ResultActions result) throws Exception {
        return result.andReturn().getResponse().getContentAsString(java.nio.charset.StandardCharsets.UTF_8);
    }
}
