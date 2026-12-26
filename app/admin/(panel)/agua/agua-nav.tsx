import Link from "next/link";
import { getAgua, waterQueues } from "@/lib/agua";

export async function AguaNav({ current }: { current: string }) {
  const { simulation } = await getAgua<{ simulation?: boolean }>("config");
  const links = [
    ...Object.entries(waterQueues).map(([key, label]) => ({ key, label, href: `/admin/agua?queue=${key}` })),
    { key: "alertas", label: "Alertas", href: "/admin/agua/alertas" },
    { key: "pozos", label: "Pozos", href: "/admin/agua/pozos" },
    { key: "fuentes", label: "Fuentes", href: "/admin/agua/fuentes" },
    { key: "estado", label: "Estado", href: "/admin/agua/estado" },
    { key: "registro", label: "Registro", href: "/admin/agua/registro" },
    { key: "ajustes", label: "Ajustes", href: "/admin/agua/ajustes" },
  ];
  return (<>
    {simulation && <p className="mt-4 rounded-md border-2 border-ink bg-paper p-3 font-bold">Simulación: no es una alerta oficial</p>}
    <nav aria-label="Secciones de Reportar Agua" className="mt-4 flex flex-wrap gap-2">
      {links.map(link => (
        <Link key={link.key} href={link.href} aria-current={current === link.key ? "page" : undefined}
          className="inline-flex min-h-9 items-center rounded-md border border-line bg-paper px-3 text-sm font-semibold hover:bg-mist aria-[current=page]:border-teal aria-[current=page]:bg-mist aria-[current=page]:underline">
          {link.label}
        </Link>
      ))}
    </nav>
  </>);
}

export function Pager({ page, hasNextPage, href }: { page: number; hasNextPage: boolean; href: (page: number) => string }) {
  if (page === 1 && !hasNextPage) return null;
  return (
    <nav aria-label="Páginas" className="mt-4 flex items-center gap-4 text-sm">
      {page > 1 && <Link href={href(page - 1)} className="civic-link">← Anterior</Link>}
      <span className="text-muted">Página {page}</span>
      {hasNextPage && <Link href={href(page + 1)} className="civic-link">Siguiente →</Link>}
    </nav>
  );
}
