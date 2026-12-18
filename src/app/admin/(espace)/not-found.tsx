import Link from "next/link";

export default function AdminNotFound() {
  return (
    <div className="adm-card mx-auto mt-10 max-w-lg p-8 text-center">
      <p className="font-condensed text-5xl text-ink/20">404</p>
      <h1 className="mt-2 text-lg font-semibold">Introuvable</h1>
      <p className="mt-1 text-sm text-ink/60">Cet élément n&apos;existe pas ou a été supprimé.</p>
      <Link href="/admin" className="adm-btn adm-btn-ghost mt-5">
        Retour au tableau de bord
      </Link>
    </div>
  );
}
