import Link from "next/link";
import { formatDateTime } from "@/components/status-pill";
import { pageNumber } from "@/lib/api";
import { alertEvents, alertOrigins, alertStates, alertViews, getAgua, waterSeverities, waterTypes, type WaterAlert, type WaterAlertLog } from "@/lib/agua";
import { AguaNav, Pager } from "../agua-nav";
import { AlertActions } from "./alert-actions";

export const instant = false;

const modes = ["apagadas", "en sombra", "visibles en las apps"];

function AlertCard({ alert }: { alert: WaterAlert }) {
  const official = alert.origin === "OFICIAL";
  return (
    <li className={`surface border-l-4 p-4 ${official ? "border-l-teal" : "border-l-coral"}`}>
      <p className="text-xs font-bold uppercase tracking-wide">{alertOrigins[alert.origin]}</p>
      <h2 className="mt-1 font-semibold">{alert.title}</h2>
      <p className="mt-1 text-sm">{alertStates[alert.state]}{alert.paused && !alert.closedAt && " · Pausada"} · Nivel {alert.level}{alert.provinces.length > 0 && ` · ${alert.provinces.join(", ")}`}</p>
      <p className="mt-2 text-sm">{alert.reason}</p>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        <dt className="text-muted">Empezó</dt><dd>{formatDateTime(alert.startedAt)}</dd>
        <dt className="text-muted">Último dato</dt><dd>{formatDateTime(alert.updatedAt)}</dd>
        <dt className="text-muted">{alert.closedAt ? "Terminó" : "Vence"}</dt><dd>{formatDateTime(alert.closedAt ?? alert.expiresAt)}</dd>
        <dt className="text-muted">Se habría enviado</dt><dd>{alert.notified} {alert.notified === 1 ? "notificación" : "notificaciones"}{alert.waiting > 0 && `; ${alert.waiting} en espera por la pausa entre envíos`}</dd>
        {alert.verdict && <><dt className="text-muted">Evaluación</dt><dd className="font-semibold">{alert.verdict === "FALSA" ? "Falsa alarma" : "Correcta"}{alert.verdictNote && `: ${alert.verdictNote}`}</dd></>}
      </dl>
      {alert.latitude !== null && <a className="civic-link text-sm" target="_blank" rel="noreferrer" href={`https://www.openstreetmap.org/?mlat=${alert.latitude}&mlon=${alert.longitude}#map=16/${alert.latitude}/${alert.longitude}`}>Ver la zona en el mapa</a>}
      {alert.url && <a className="civic-link text-sm" target="_blank" rel="noreferrer" href={alert.url}>Ver el original del SMN</a>}
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer font-semibold">Historial{alert.evidence.length > 0 && " y avisos que la generaron"}</summary>
        <ul className="mt-2 grid gap-1">
          {alert.events.map(event => <li key={`${event.at}-${event.kind}`} className="break-words">{formatDateTime(event.at)}: {alertEvents[event.kind] ?? event.kind} (nivel {event.level}). {event.detail}</li>)}
        </ul>
        {alert.evidence.length > 0 && (
          <ul className="mt-3 grid gap-1 border-t border-line pt-3">
            {alert.evidence.map(report => (
              <li key={report.id} className="break-words">
                {formatDateTime(report.observedAt)}: {waterTypes[report.type]}, {waterSeverities[report.severity].toLowerCase()}{report.hidden && ", oculto"}{report.resolved && ", resuelto"}. {report.description}
              </li>
            ))}
          </ul>
        )}
      </details>
      <AlertActions alert={alert} />
    </li>
  );
}

export default async function AguaAlertsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const view = typeof params.view === "string" && params.view in alertViews ? params.view as keyof typeof alertViews : "open";
  const log = await getAgua<WaterAlertLog>(`alerts?view=${view}&page=${pageNumber(params)}`);
  return (
    <main className="admin-shell py-6">
      <h1 className="text-xl font-bold tracking-[-.02em]">Alertas</h1>
      <p className="text-sm text-muted">Qué se le avisaría a cada lugar seguido, para revisar falsas alarmas antes de encender los envíos.</p>
      <AguaNav current="alertas" />
      <section aria-labelledby="sombra" className="surface mt-4 p-4">
        <h2 id="sombra" className="font-semibold">Modo sombra: nadie recibe notificaciones</h2>
        <p className="mt-1 text-sm">Avisos de vecinos: {modes[log.communityMode]}. Alertas oficiales: {modes[log.officialMode]}. Lugares seguidos: {log.places}. Última evaluación: {log.evaluatedAt ? formatDateTime(log.evaluatedAt) : "nunca"}.</p>
        <p className="mt-1 text-sm text-muted">Con avisos recientes o alertas abiertas se evalúa cada minuto; sin nada en curso, al llegar un aviso o una importación. Los avisos se cuentan por teléfono, que es más fácil de falsear que una cuenta.</p>
        {log.failedAt && <p role="alert" className="mt-2 break-words text-sm text-danger">La última evaluación falló el {formatDateTime(log.failedAt)}: {log.error}</p>}
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="text-left font-semibold">Últimos 7 días</caption>
            <thead><tr className="text-muted">{["Origen", "Alertas", "Envíos", "Correctas", "Falsas", "Sin evaluar"].map(h => <th key={h} scope="col" className="py-1 pr-4 font-semibold">{h}</th>)}</tr></thead>
            <tbody>
              {log.lastWeek.map(row => (
                <tr key={row.origin}>
                  <th scope="row" className="py-1 pr-4 font-normal">{alertOrigins[row.origin]}</th>
                  {[row.alerts, row.notified, row.correct, row.false, row.alerts - row.correct - row.false].map((n, i) => <td key={i} className="py-1 pr-4">{n}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <nav aria-label="Listas de alertas" className="mt-4 flex flex-wrap gap-4 text-sm">
        {Object.entries(alertViews).map(([key, label]) => <Link key={key} href={`/admin/agua/alertas?view=${key}`} aria-current={view === key ? "page" : undefined} className="civic-link aria-[current=page]:font-bold">{label}</Link>)}
      </nav>
      {!log.alerts?.length && <p className="surface mt-4 p-8 text-center font-semibold">No hay alertas en esta lista.</p>}
      <ul className="mt-4 grid gap-3 md:grid-cols-2">{log.alerts?.map(alert => <AlertCard key={alert.id} alert={alert} />)}</ul>
      <Pager page={log.page} hasNextPage={log.hasNextPage} href={n => `/admin/agua/alertas?view=${view}&page=${n}`} />
    </main>
  );
}
