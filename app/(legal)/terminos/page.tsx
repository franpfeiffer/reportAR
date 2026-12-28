import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Condiciones de uso | ReportAR",
  description: "Reglas para publicar reportes en ReportAR.",
};

const UPDATED = "28 de diciembre de 2026";

export default function TermsPage() {
  const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
  return (
    <>
      <h1 className="page-title">Condiciones de uso</h1>
      <p className="muted mt-4 text-sm">Última actualización: {UPDATED}</p>
      <p className="body-lead mt-5">
        Al enviar un reporte en ReportAR aceptás estas condiciones. Si no estás de
        acuerdo, no envíes reportes.
      </p>

      <h2>Para qué sirve</h2>
      <p>
        ReportAR sirve para reportar problemas en la vía pública y seguir su estado. Es un proyecto independiente:
        no es un servicio oficial de ningún gobierno ni municipio, y no garantiza que el problema se resuelva ni
        en qué plazo.
      </p>

      <h2>Reportes de robo</h2>
      <p>
        Reportar un robo en ReportAR no reemplaza la denuncia policial. Si estás en peligro, llamá al 911, y hacé
        la denuncia en la comisaría o en el sitio web de tu provincia. No acuses a personas concretas ni incluyas
        nombres, fotos de caras o patentes. El mapa de zonas se arma con los reportes de los vecinos: no es una
        estadística oficial ni dice que una zona sea segura o insegura.
      </p>

      <h2>Tolerancia cero con el contenido abusivo</h2>
      <p>Los reportes son públicos. No está permitido publicar:</p>
      <ul>
        <li>insultos, amenazas, acoso o discriminación;</li>
        <li>contenido sexual, violento o ilegal;</li>
        <li>datos personales de otras personas (nombres, teléfonos, caras o patentes reconocibles);</li>
        <li>spam, publicidad o reportes falsos o en broma;</li>
        <li>fotos que no muestren el problema reportado.</li>
      </ul>
      <p>
        Filtramos automáticamente el lenguaje ofensivo. Cualquier persona puede denunciar un reporte desde la app,
        y los reportes con varias denuncias se ocultan hasta que los revisamos. Revisamos las denuncias dentro de
        las 24 horas y eliminamos el contenido que no cumpla estas reglas. Podemos bloquear el envío de reportes
        a quien las incumpla.
      </p>

      <h2>Tu contenido</h2>
      <p>
        Sos responsable de lo que publicás. Al enviar un reporte nos permitís mostrarlo públicamente y compartirlo
        con el municipio que corresponde para que pueda gestionarlo. Podés pedir que lo borremos en cualquier
        momento escribiendo a {mail} con el código del reporte.
      </p>

      <h2>ReportAR Pro</h2>
      <p>
        Reportar, ver los mapas y las alertas es gratis. ReportAR Pro es una suscripción mensual opcional que saca la
        publicidad, arma tus reclamos y análisis de pozo en PDF y te deja seguir reportes de otros vecinos. El precio
        se muestra antes de comprar. Se renueva sola cada mes hasta que la canceles desde tu cuenta de Apple o de
        Google Play, y seguís teniendo Pro hasta el final del período pagado. Los reembolsos los maneja cada tienda.
        Tener Pro no hace que un reclamo se atienda antes.
      </p>

      <h2>Privacidad</h2>
      <p>
        Cómo tratamos los datos está explicado en la <Link href="/privacidad">política de privacidad</Link>.
      </p>

      <h2>Cambios y contacto</h2>
      <p>
        Podemos actualizar estas condiciones; la fecha de arriba indica la última versión. Para cualquier consulta
        o para denunciar contenido, escribinos a {mail}.
      </p>
    </>
  );
}
