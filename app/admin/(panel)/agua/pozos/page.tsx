import Link from "next/link";
import { formatDateTime } from "@/components/status-pill";
import { pageNumber } from "@/lib/api";
import { getAgua, wellStatuses, type WellList } from "@/lib/agua";
import { AguaNav, Pager } from "../agua-nav";
import { WellActions } from "./well-actions";

export const instant = false;

export default async function AguaWellsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const view = params.view === "hidden" ? "hidden" : "visible";
  const list = await getAgua<WellList>(`wells?view=${view}&page=${pageNumber(params)}`);
  return (
    <main className="admin-shell py-6">
      <h1 className="text-xl font-bold tracking-[-.02em]">Agua de pozo</h1>
      <p className="text-sm text-muted">Análisis de laboratorio que las personas eligieron compartir. Los cargan ellas: nadie los verificó.</p>
      <AguaNav current="pozos" />
      <p className="surface mt-4 p-4 text-sm">Solo se muestra una zona de unos 10 km: el lugar exacto del pozo no llega al servidor. En las apps, una zona aparece recién cuando varios teléfonos comparten la misma sustancia.</p>
      <nav aria-label="Listas de análisis" className="mt-4 flex flex-wrap gap-4 text-sm">
        {[["visible", "Compartidos"], ["hidden", "Ocultos"]].map(([key, label]) => <Link key={key} href={`/admin/agua/pozos?view=${key}`} aria-current={view === key ? "page" : undefined} className="civic-link aria-[current=page]:font-bold">{label}</Link>)}
      </nav>
      {!list.samples?.length && <p className="surface mt-4 p-8 text-center font-semibold">No hay análisis en esta lista.</p>}
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {list.samples?.map(sample => (
          <li key={sample.id} className="surface p-4">
            <h2 className="break-words font-semibold">{sample.province}, zona de {sample.latitude.toFixed(2)}, {sample.longitude.toFixed(2)}</h2>
            <p className="mt-1 break-words text-sm">Muestra del {sample.sampledOn.split("-").reverse().join("/")}. Laboratorio: {sample.laboratory}. Cargado el {formatDateTime(sample.createdAt)}.</p>
            <ul className="mt-2 grid gap-1 text-sm">
              {sample.results.map(result => (
                <li key={result.substance}>{list.names[result.substance] ?? result.substance}: {result.unit === "presencia" ? (result.value ? "presencia" : "ausencia") : `${result.lessThan ? "menos de " : ""}${result.value.toLocaleString("es-AR", { maximumFractionDigits: 6 })} ${result.unit}`} · <strong>{wellStatuses[result.status] ?? result.status}</strong></li>
              ))}
            </ul>
            <WellActions id={sample.id} hidden={sample.hidden} />
          </li>
        ))}
      </ul>
      <Pager page={list.page} hasNextPage={list.hasNextPage} href={n => `/admin/agua/pozos?view=${view}&page=${n}`} />
    </main>
  );
}
