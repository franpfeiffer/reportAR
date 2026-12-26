import { formatDateTime } from "@/components/status-pill";
import { getAgua } from "@/lib/agua";
import { AguaNav } from "../agua-nav";

export const instant = false;

const parts: Record<string, string> = { database: "Base de datos", official: "Datos del SMN", alerts: "Alertas" };
const states: Record<string, string> = { ok: "Bien", off: "Apagado", late: "Atrasado", failing: "Con fallas" };

type ServerError = { message: string; detail: string; times: number; firstAt: string; lastAt: string };

export default async function AguaStatePage() {
  const { checks, errors } = await getAgua<{ checks: Record<string, string>; errors: ServerError[] | null }>("errors");
  return (
    <main className="admin-shell py-6">
      <h1 className="text-xl font-bold tracking-[-.02em]">Estado del servidor</h1>
      <p className="text-sm text-muted">Qué funciona ahora y qué falló en los últimos 30 días. Los errores nuevos tardan hasta un minuto en aparecer.</p>
      <AguaNav current="estado" />
      <dl className="mt-4 grid gap-3 sm:grid-cols-3">
        {Object.keys(parts).map(key => (
          <div key={key} className="surface p-4">
            <dt className="text-sm text-muted">{parts[key]}</dt>
            <dd className={`mt-1 text-lg font-bold ${checks[key] === "late" || checks[key] === "failing" ? "text-danger" : ""}`}>{states[checks[key]] ?? checks[key]}</dd>
          </div>
        ))}
      </dl>
      <h2 className="mt-6 font-semibold">Errores</h2>
      {errors?.length ? (
        <ul className="mt-2 grid gap-3">
          {errors.map(error => (
            <li key={error.message} className="surface break-words p-4 text-sm">
              <p className="font-semibold">{error.message}</p>
              {error.detail && <p className="mt-1">{error.detail}</p>}
              <p className="mt-1 text-muted">{error.times === 1 ? "1 vez" : `${error.times} veces`}. Último: {formatDateTime(error.lastAt)}. Primero: {formatDateTime(error.firstAt)}.</p>
            </li>
          ))}
        </ul>
      ) : <p className="surface mt-2 p-4 text-sm">No hubo errores.</p>}
    </main>
  );
}
