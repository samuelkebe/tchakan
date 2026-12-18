package org.tchakan.domain.model.shared;

import java.text.Normalizer;
import java.util.Locale;

/** Génère des identifiants d'URL (« Casquette Vibe » → « casquette-vibe »), comme ceux du site. */
public final class Slugs {
    private Slugs() {
    }

    public static String slugify(String text) {
        if (text == null) {
            return "";
        }
        String noAccents = Normalizer.normalize(text, Normalizer.Form.NFD).replaceAll("\\p{M}", "");
        return noAccents.toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("(^-+|-+$)", "");
    }
}
