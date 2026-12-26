import { formatDateTime } from "@/components/status-pill";
import { getAgua, sourceStatuses, waterSources, type DoubtfulAlert, type WaterSource } from "@/lib/agua";
import { AguaNav } from "../agua-nav";
import { RunButton } from "./run-button";

export const instant = false;

const when = (date: string | null) => date ? formatDateTime(date) : "nunca";

export default async function AguaSourcesPage() {
  const { importsEnabled, sources, doubtful } = await getAgua<{ importsEnabled: boolean; sources: WaterSource[]; doubtful: DoubtfulAlert[] | null }>("sources");
  return (
    <main className="admin-shell py-6">
      <h1 className="text-xl font-bold tracking-[-.02em]">Fuentes oficiales</h1>
      <p className="text-sm text-muted">Cómo vienen las descargas. Si una falla, las apps siguen mostrando el último dato bueno con su fecha.</p>
      <AguaNav current="fuentes" />
      {!importsEnabled && <p className="surface mt-4 p-4 font-semibold">Las importaciones están apagadas. Se encienden en Ajustes.</p>}
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {sources.map(source => {
          const { name, items } = waterSources[source.id] ?? { name: source.id, items: "elementos" };
          return (
            <section key={source.id} aria-labelledby={source.id} className="surface p-4">
              <h2 id={source.id} className="font-semibold">{name}</h2>
              <p className="mt-1 text-lg font-bold">{sourceStatuses[source.status]}</p>
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                <dt className="text-muted">Última importación buena</dt><dd>{when(source.lastSuccessAt)}</dd>
                <dt className="text-muted">Último intento</dt><dd>{when(source.lastAttemptAt)}</dd>
                {importsEnabled && <><dt className="text-muted">Próximo intento</dt><dd>{when(source.nextAttemptAt)}</dd></>}
                {source.dataAt && <><dt className="text-muted">Fecha que da la fuente</dt><dd>{when(source.dataAt)}</dd></>}
                <dt className="text-muted">Contenido</dt><dd>{source.items} {items}{source.rejected > 0 && `; ${source.rejected} sin poder leer`}</dd>
              </dl>
              {source.failures > 0 && <p className="mt-2 break-words text-sm text-danger">Fallos seguidos: {source.failures}. {source.lastError}</p>}
              {importsEnabled && <RunButton id={source.id} name={name} />}
              {source.runs.length > 0 && (
                <details className="mt-3 text-sm">
                  <summary className="cursor-pointer font-semibold">Últimos intentos</summary>
                  <ul className="mt-2 grid gap-1">
                    {source.runs.map(run => (
                      <li key={run.at} className="break-words">
                        {formatDateTime(run.at)}: {run.ok ? `bien, ${run.items} ${items}${run.rejected ? `, ${run.rejected} sin poder leer` : ""}` : `falló. ${run.error}`}
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </section>
          );
        })}
      </div>
      {!!doubtful?.length && (
        <section aria-labelledby="dudosas" className="surface mt-4 p-4">
          <h2 id="dudosas" className="font-semibold">Alertas con hora dudosa</h2>
          <p className="text-sm text-muted">El SMN las publicó con una hora de emisión futura, así que el vencimiento puede estar corrido. Las apps lo aclaran. Comparalas con el original.</p>
          <ul className="mt-2 grid gap-2 text-sm">
            {doubtful.map(alert => (
              <li key={alert.id}>
                <span className="font-semibold">{alert.headline}</span> {alert.areaText} Emitida {formatDateTime(alert.sentAt)}, vence {formatDateTime(alert.expiresAt)}.{" "}
                <a href={alert.url} target="_blank" rel="noreferrer" className="civic-link">Ver original</a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
