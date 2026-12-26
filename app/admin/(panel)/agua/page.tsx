import { ReportMap } from "@/components/report-map";
import { formatDateTime } from "@/components/status-pill";
import { pageNumber } from "@/lib/api";
import { flagReasons, getAgua, waterQueues, waterSeverities, waterStatuses, waterTypes, type WaterReport } from "@/lib/agua";
import { AguaNav, Pager } from "./agua-nav";
import { WaterModeration } from "./water-moderation";

export const instant = false;

const empty: Record<keyof typeof waterQueues, string> = {
  flagged: "No hay denuncias sin revisar.", active: "No hay avisos activos en el mapa.", hidden: "No hay avisos ocultos.", all: "Todavía no hay avisos.",
};
const resolvedBy = { AUTOR: "quien lo reportó", VECINOS: "vecinos", ADMIN: "moderación" };

export default async function AguaPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  const page = pageNumber(query);
  const queue = typeof query.queue === "string" && Object.hasOwn(waterQueues, query.queue) ? query.queue as keyof typeof waterQueues : "flagged";
  const { reports, hasNextPage } = await getAgua<{ reports: WaterReport[]; hasNextPage: boolean }>(`reports?queue=${queue}&page=${page}`);
  const points = reports.map(r => ({ latitude: r.latitude, longitude: r.longitude, label: `${waterTypes[r.type]}, gravedad ${waterSeverities[r.severity].toLowerCase()}` }));

  return (
    <main className="admin-shell py-6">
      <h1 className="text-xl font-bold tracking-[-.02em]">Reportar Agua</h1>
      <p className="text-sm text-muted">Avisos de vecinos. No son información oficial.</p>
      <AguaNav current={queue} />
      <div className="mt-4 grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <section aria-label={waterQueues[queue]} className="grid gap-3">
          {reports.length === 0 && <p className="surface px-5 py-12 text-center font-semibold">{empty[queue]}</p>}
          {reports.map(report => (
            <article key={report.id} className="surface p-4">
              <div className="flex flex-wrap items-start gap-4">
                <div className="min-w-0 flex-1 basis-64">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h2 className="mr-1 font-bold">{waterTypes[report.type]}</h2>
                    <span className={`badge ${report.severity === 3 ? "badge-danger" : ""}`}>Gravedad: {waterSeverities[report.severity].toLowerCase()}</span>
                    {!(report.hidden && report.status === "ACTIVO") && <span className="badge">{waterStatuses[report.status]}{report.status === "RESUELTO" && report.resolvedBy ? ` por ${resolvedBy[report.resolvedBy]}` : ""}</span>}
                    {report.hidden && <span className="badge badge-danger">Oculto</span>}
                    {report.photoWithdrawn && <span className="badge badge-warning">Foto retirada</span>}
                    {Object.entries(report.flags).map(([reason, count]) => <span key={reason} className="badge badge-warning">{flagReasons[reason] ?? reason}: {count}</span>)}
                  </div>
                  <p className="mt-2 whitespace-pre-wrap break-words">{report.description || <span className="text-muted">Sin descripción.</span>}</p>
                  <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 text-sm">
                    <dt className="text-muted">Visto</dt><dd>{formatDateTime(report.observedAt)}</dd>
                    <dt className="text-muted">Recibido</dt><dd>{formatDateTime(report.receivedAt)}</dd>
                    <dt className="text-muted">Vence</dt><dd>{formatDateTime(report.expiresAt)}</dd>
                    <dt className="text-muted">Lugar</dt><dd>{report.latitude.toFixed(4)}, {report.longitude.toFixed(4)}</dd>
                    {report.votes > 0 && <><dt className="text-muted">Ya no hay agua</dt><dd>{report.votes === 1 ? "1 vecino" : `${report.votes} vecinos`}</dd></>}
                  </dl>
                </div>
                {report.photoUrl && (
                  // eslint-disable-next-line @next/next/no-img-element -- short-lived signed URL from the photo bucket
                  <img src={report.photoUrl} alt={`Foto del aviso: ${waterTypes[report.type]}`} className="h-48 w-64 rounded-md bg-mist object-contain" />
                )}
              </div>
              <WaterModeration report={report} />
            </article>
          ))}
          <Pager page={page} hasNextPage={hasNextPage} href={n => `/admin/agua?queue=${queue}&page=${n}`} />
        </section>
        {points.length > 0 && <section className="surface p-3 xl:sticky xl:top-4"><h2 className="surface-title mb-2 px-1">Mapa de esta página</h2><ReportMap points={points} /></section>}
      </div>
    </main>
  );
}
