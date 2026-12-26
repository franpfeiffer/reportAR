import { formatDateTime } from "@/components/status-pill";
import { pageNumber } from "@/lib/api";
import { getAgua, waterActions, waterSettings, waterSources, type WaterAuditEntry } from "@/lib/agua";
import { AguaNav, Pager } from "../agua-nav";

export const instant = false;

function detail({ action, details }: WaterAuditEntry) {
  if (action === "config") return `${waterSettings[details.key]?.label ?? details.key}: ${details.from} → ${details.to}`;
  if (action === "import") return waterSources[details.source]?.name ?? String(details.source);
  return details.note || "—";
}

export default async function AguaAuditPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const page = pageNumber(await searchParams);
  const { entries, hasNextPage } = await getAgua<{ entries: WaterAuditEntry[] | null; hasNextPage: boolean }>(`audit?page=${page}`);
  return (
    <main className="admin-shell py-6">
      <h1 className="text-xl font-bold tracking-[-.02em]">Registro de moderación</h1>
      <p className="text-sm text-muted">Quién hizo cada cambio en Reportar Agua. No se puede editar ni borrar.</p>
      <AguaNav current="registro" />
      <div className="surface mt-4 overflow-x-auto">
        <table className="w-full min-w-[44rem] text-left text-sm">
          <thead><tr className="border-b border-line text-muted">{["Fecha", "Persona", "Acción", "Detalle", "Aviso"].map(h => <th key={h} scope="col" className="px-4 py-2 font-semibold">{h}</th>)}</tr></thead>
          <tbody>
            {!entries?.length && <tr><td colSpan={5} className="px-4 py-8 text-center font-semibold">Todavía no hay cambios.</td></tr>}
            {entries?.map(entry => (
              <tr key={entry.id} className="border-b border-line align-top last:border-0">
                <td className="whitespace-nowrap px-4 py-2">{formatDateTime(entry.createdAt)}</td>
                <td className="px-4 py-2">{entry.actor}</td>
                <td className="px-4 py-2">{waterActions[entry.action] ?? entry.action}</td>
                <td className="break-words px-4 py-2">{detail(entry)}</td>
                <td className="px-4 py-2 font-mono text-xs">{entry.reportId?.slice(0, 8) ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pager page={page} hasNextPage={hasNextPage} href={n => `/admin/agua/registro?page=${n}`} />
    </main>
  );
}
