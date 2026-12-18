import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Card, EmptyState, NoAccess, PageHeader } from "@/components/admin/ui";
import { api, can, getCurrentUser } from "@/lib/admin/api";
import { LOG_TYPE, formatDateTime } from "@/lib/admin/labels";
import type { AccessLog, LogType, Paged } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Journal d'accès" };

const PAGE_SIZE = 50;
const TYPES = Object.keys(LOG_TYPE) as LogType[];

export default async function JournalPage({
  searchParams,
}: {
  searchParams: Promise<{ login?: string; type?: string; du?: string; au?: string; page?: string }>;
}) {
  const user = await getCurrentUser();
  if (!can(user, "CONSULTER_JOURNAL")) return <NoAccess />;
  const sp = await searchParams;
  const page = Math.max(0, Number(sp.page) || 0);
  const type = TYPES.includes(sp.type as LogType) ? (sp.type as LogType) : undefined;
  const day = /^\d{4}-\d{2}-\d{2}$/;

  const params = new URLSearchParams({ page: String(page), size: String(PAGE_SIZE) });
  if (sp.login?.trim()) params.set("login", sp.login.trim());
  if (type) params.set("type", type);
  if (sp.du && day.test(sp.du)) params.set("from", `${sp.du}T00:00:00`);
  if (sp.au && day.test(sp.au)) params.set("to", `${sp.au}T23:59:59`);
  const logs = await api<Paged<AccessLog>>(`/access-logs?${params}`);

  const pageHref = (n: number) => {
    const q = new URLSearchParams(Object.entries(sp).filter(([, v]) => v) as [string, string][]);
    q.set("page", String(n));
    return `/admin/journal?${q}`;
  };

  return (
    <>
      <PageHeader title="Journal d'accès" description="Connexions, échecs et actions sensibles sur les comptes et les profils." />

      <form className="adm-card mb-4 grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[1fr_10rem_10rem_10rem_auto]">
        <label>
          <span className="adm-label">Utilisateur</span>
          <input name="login" defaultValue={sp.login} className="adm-input" placeholder="login" />
        </label>
        <label>
          <span className="adm-label">Type</span>
          <select name="type" defaultValue={type ?? ""} className="adm-input">
            <option value="">Tous</option>
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {LOG_TYPE[t].label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="adm-label">Du</span>
          <input name="du" type="date" defaultValue={sp.du} className="adm-input" />
        </label>
        <label>
          <span className="adm-label">Au</span>
          <input name="au" type="date" defaultValue={sp.au} className="adm-input" />
        </label>
        <div className="flex items-end gap-2">
          <button type="submit" className="adm-btn adm-btn-dark">
            Filtrer
          </button>
          <Link href="/admin/journal" className="adm-btn adm-btn-ghost">
            Effacer
          </Link>
        </div>
      </form>

      <Card flush>
        {logs.content.length ? (
          <div className="overflow-x-auto">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Événement</th>
                  <th>Auteur</th>
                  <th>Adresse IP</th>
                </tr>
              </thead>
              <tbody>
                {logs.content.map((log) => (
                  <tr key={log.id}>
                    <td className="whitespace-nowrap text-ink/70">{formatDateTime(log.createdAt)}</td>
                    <td>
                      <Badge tone={LOG_TYPE[log.type]?.tone ?? "neutral"}>{LOG_TYPE[log.type]?.label ?? log.type}</Badge>
                    </td>
                    <td>
                      <span className="font-medium">{log.libelle}</span>
                      {log.description && log.description !== log.libelle && (
                        <span className="block text-xs text-ink/55">{log.description}</span>
                      )}
                    </td>
                    <td>{log.auteur ?? "—"}</td>
                    <td className="font-mono text-xs text-ink/60">{log.adresseIp ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="Aucun événement">Aucune entrée ne correspond à ces filtres.</EmptyState>
        )}
      </Card>

      {logs.totalPages > 1 && (
        <nav className="mt-4 flex items-center justify-between text-sm" aria-label="Pagination">
          <span className="text-ink/60">
            Page {logs.pageNumber + 1} sur {logs.totalPages} · {logs.totalElements} événements
          </span>
          <div className="flex gap-2">
            {!logs.first && (
              <Link href={pageHref(page - 1)} className="adm-btn adm-btn-ghost adm-btn-sm">
                ← Précédente
              </Link>
            )}
            {!logs.last && (
              <Link href={pageHref(page + 1)} className="adm-btn adm-btn-ghost adm-btn-sm">
                Suivante →
              </Link>
            )}
          </div>
        </nav>
      )}
    </>
  );
}
