-- Supprimer une variante emporte son stock et ses mouvements ; supprimer un produit emporte ses
-- variantes et ses photos. Les adapters (ProductVariantRepositoryAdapter.deleteById) comptent
-- sur ces cascades : sans elles, toute suppression échouait sur stocks_variante_id_fkey (HTTP 409).
-- Les lignes de commande restent protégées : le service refuse de supprimer une variante vendue.

alter table variantes_produit drop constraint variantes_produit_produit_id_fkey,
    add constraint variantes_produit_produit_id_fkey
        foreign key (produit_id) references produits (id) on delete cascade;

alter table images_produit drop constraint images_produit_produit_id_fkey,
    add constraint images_produit_produit_id_fkey
        foreign key (produit_id) references produits (id) on delete cascade;

alter table stocks drop constraint stocks_variante_id_fkey,
    add constraint stocks_variante_id_fkey
        foreign key (variante_id) references variantes_produit (id) on delete cascade;

alter table mouvements_stock drop constraint mouvements_stock_variante_id_fkey,
    add constraint mouvements_stock_variante_id_fkey
        foreign key (variante_id) references variantes_produit (id) on delete cascade;
