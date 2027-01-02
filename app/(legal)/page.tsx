import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ReportAR | Avisá los problemas de tu ciudad",
  description: "App gratis para avisar baches, luces que no andan, basura o calles inundadas y ver en un mapa lo que avisaron otros vecinos.",
};

export default function HomePage() {
  return (
    <>
      <h1 className="page-title">Avisá los problemas de tu ciudad</h1>
      <p className="body-lead mt-5">
        Un bache, una luz que no anda, basura acumulada o una calle inundada: lo marcás en un mapa, contás qué pasa y los
        demás vecinos lo ven.
      </p>
      <p className="mt-8">
        <a href="/app" className="civic-button civic-button-primary !text-white !no-underline">Bajar gratis para iPhone</a>
      </p>
      <p className="text-muted">No hace falta crear una cuenta. La versión para Android todavía no está publicada.</p>

      <h2>Cómo funciona</h2>
      <ul>
        <li><strong>Marcás el lugar</strong> en el mapa o escribís la dirección.</li>
        <li><strong>Contás qué pasa</strong> y, si querés, sumás una foto.</li>
        <li><strong>Seguís tu reporte</strong> y mirás los de otros vecinos.</li>
      </ul>

      <h2>En una emergencia</h2>
      <p>
        ReportAR no es un servicio de emergencias ni reemplaza a Defensa Civil. Si hay peligro, llamá al{" "}
        <a href="tel:911">911</a> o a los <a href="tel:100">bomberos (100)</a>.
      </p>
    </>
  );
}
