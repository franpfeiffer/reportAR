import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Política de privacidad | ReportAR",
  description: "Qué datos usa ReportAR, para qué y cómo pedir que se borren.",
};

const UPDATED = "28 de diciembre de 2026";

export default function PrivacyPage() {
  const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
  return (
    <>
      <h1 className="page-title">Política de privacidad</h1>
      <p className="muted mt-4 text-sm">Última actualización: {UPDATED}</p>
      <p className="body-lead mt-5">
        ReportAR es un servicio para reportar problemas en la vía pública (baches, luminarias, basura,
        inundaciones, árboles) y robos, y seguir su estado. Funciona en la app para Android y la app para
        iPhone. No pedimos crear una cuenta ni tu nombre, mail o teléfono.
      </p>
      <p>Responsable de los datos: Francisco Pfeiffer, Argentina. Contacto: {mail}.</p>

      <h2>Qué datos usamos</h2>
      <ul>
        <li>
          <strong>El contenido del reporte:</strong> categoría, descripción, dirección, provincia, ciudad y,
          si lo marcás, el punto en el mapa (coordenadas).
        </li>
        <li>
          <strong>Reportes de robo:</strong> además, el tipo de robo y, si lo indicás, cuándo pasó. El punto en
          el mapa se guarda redondeado a unos 100 metros, para que no se pueda ubicar una casa o una persona.
        </li>
        <li>
          <strong>Ubicación:</strong> solo cuando tocás “Mi ubicación”, para completar el punto del reporte.
          No seguimos tu ubicación en segundo plano ni la guardamos aparte del reporte.
        </li>
        <li>
          <strong>Foto (opcional):</strong> la que sacás o elegís de tu galería para el reporte.
        </li>
        <li>
          <strong>Código de seguimiento:</strong> al enviar un reporte, la app guarda en tu teléfono su código
          y una clave para adjuntar la foto. En nuestro servidor guardamos solo una versión cifrada (hash) de
          esa clave.
        </li>
        <li>
          <strong>Dirección IP:</strong> la usamos para limitar los envíos (máximo 10 por hora) y evitar abusos.
          Guardamos solo un hash de la IP, no la IP en sí, y lo borramos después de un día sin actividad. Los
          registros técnicos del servidor pueden incluir la IP por un tiempo corto, para seguridad y
          diagnóstico. Si denunciás un reporte, guardamos junto a la denuncia un hash de la IP, para no contar dos
          veces la misma.
        </li>
      </ul>
      <p>No vendemos datos, no usamos herramientas de analítica y no te seguimos en otras apps ni sitios.</p>

      <h2>Publicidad y ReportAR Pro</h2>
      <p>
        Desde la versión 0.4, la versión gratis de la app muestra anuncios de Google AdMob en Inicio, Explorar y Mis
        reportes. No hay anuncios en Reportar Agua, junto a las alertas ni mientras hacés un reporte.
      </p>
      <ul>
        <li>
          <strong>Anuncios no personalizados:</strong> le pedimos a Google que no use tu actividad para elegirlos, y la
          app no usa el identificador de publicidad del teléfono. No le mandamos tus reportes, tus lugares, tus
          análisis ni el punto de tu GPS.
        </li>
        <li>
          <strong>Qué recibe Google:</strong> para mostrar y medir los anuncios y evitar fraudes, su herramienta recibe tu
          dirección IP (de la que puede estimar una zona aproximada), datos del teléfono y de la app, identificadores
          propios de la app, qué anuncios viste o tocaste y datos de errores y rendimiento. Más información en{" "}
          <a href="https://policies.google.com/technologies/partner-sites">cómo usa Google estos datos</a>.
        </li>
        <li>
          <strong>ReportAR Pro:</strong> es una suscripción opcional que saca los anuncios. La cobran Apple o Google. No vemos tu
          tarjeta ni guardamos tu compra en nuestro servidor: la app le pregunta a la tienda si está activa.
        </li>
        <li>
          <strong>PDF y reportes que seguís:</strong> los PDF se arman en tu teléfono y solo salen si los compartís. La lista
          de reportes que seguís también queda en tu teléfono.
        </li>
      </ul>

      <h2>Los reportes son públicos</h2>
      <p>
        La categoría, la descripción, la dirección, el punto en el mapa, la foto y el estado de cada reporte
        se muestran a cualquier persona en la app y al municipio que corresponde. No incluyas datos personales
        tuyos ni de otras personas en la descripción, y evitá fotos donde se vean caras o patentes.
      </p>
      <p>
        Con los reportes de robo de los últimos 90 días mostramos un mapa de zonas (ninguno, pocos, algunos o
        muchos robos reportados), agrupados en cuadrículas de unos 500 metros. Una zona solo se marca si tiene al
        menos 3 reportes. Este mapa se basa en lo que reportan los vecinos y no es un dato oficial.
      </p>

      <h2>Reportar Agua</h2>
      <p>
        En esta sección los vecinos avisan sobre calles anegadas, desagües tapados y agua en ascenso.
        También muestra alertas oficiales, deja seguir lugares y guardar análisis de agua de pozo. Usa estos datos:
      </p>
      <ul>
        <li>
          <strong>El aviso:</strong> tipo, gravedad, cuándo lo viste, el punto en el mapa y, si querés, una
          descripción y una foto. Son públicos, sin decir quién los mandó. El punto se guarda con una precisión de
          unos 11 metros, así que puede señalar una casa: si te preocupa, marcá la esquina.
        </li>
        <li>
          <strong>Foto:</strong> le sacamos los datos ocultos, como el lugar y el modelo del teléfono, antes de
          publicarla.
        </li>
        <li>
          <strong>Identificador del teléfono:</strong> la app crea un código al azar, que no sale de tu cuenta ni de
          tu número. Guardamos solo un hash, para limitar los envíos, detectar repetidos y contar denuncias. A los 30
          días borramos lo que une un aviso con un teléfono, y también las denuncias y los votos de “ya no hay agua”.
        </li>
        <li>
          <strong>Sin conexión:</strong> el aviso queda guardado en tu teléfono hasta que se pueda enviar.
        </li>
        <li>
          <strong>Lugares que seguís (opcional):</strong> guardamos el punto redondeado a unos 100 metros, el radio y
          qué alertas elegiste, junto a un hash de un código que solo tiene tu teléfono. No los mostramos a nadie ni
          los unimos con tus avisos. El nombre que les ponés queda en tu teléfono. Se borran cuando los quitás, o
          después de 180 días sin que abras la app.
        </li>
        <li>
          <strong>Análisis de agua de pozo (opcional):</strong> quedan en tu teléfono, salvo que elijas compartirlos.
          Si los compartís, recibimos la zona aproximada (alrededor de 1 km), la fecha, el laboratorio y los
          resultados, nunca el lugar exacto. Al público le mostramos solo totales por zonas de unos 10 km, y recién
          cuando hay datos de al menos 3 teléfonos. Podés borrar lo compartido desde la app.
        </li>
      </ul>
      <p>
        Los avisos salen del mapa cuando vencen o se resuelven, pero los conservamos como historial. No se los
        enviamos a TypeSafe. Son información de vecinos, no una alerta oficial: ante una emergencia, llamá al 911 o a
        Defensa Civil (103).
      </p>

      <h2>Para qué los usamos</h2>
      <ul>
        <li>Registrar el reporte, mostrarlo a la comunidad y al municipio responsable, y dejarte seguir su estado.</li>
        <li>Estimar la urgencia del problema según la descripción y la categoría (no se hace con los robos).</li>
        <li>Mostrar las zonas con reportes de robo.</li>
        <li>Convertir direcciones en puntos del mapa y al revés.</li>
        <li>Prevenir abusos y mantener el servicio funcionando.</li>
      </ul>
      <p>
        La base legal es tu consentimiento al enviar el reporte y nuestro interés legítimo en prevenir abusos,
        según la Ley 25.326 de Protección de Datos Personales.
      </p>

      <h2>Con quién se comparten</h2>
      <ul>
        <li><strong>Municipios:</strong> ven los reportes de su zona para gestionarlos.</li>
        <li>
          <strong>TypeSafe:</strong> recibe la descripción y la categoría (no la dirección ni la foto) para
          estimar la urgencia. Los reportes de robo no se le envían.
        </li>
        <li>
          <strong>OpenStreetMap (Nominatim):</strong> recibe la dirección o las coordenadas que buscás, a través
          de nuestro servidor.
        </li>
        <li>
          <strong>Instituto Geográfico Nacional (Argenmap):</strong> los mapas de la app y del sitio se descargan
          de sus servidores, que reciben la zona del mapa que estás mirando.
        </li>
        <li>
          <strong>Proveedores de infraestructura:</strong> Neon (base de datos y almacenamiento de fotos en
          Estados Unidos), nuestro servidor privado y Vercel (panel web). Solo procesan los datos para
          prestarnos el servicio.
        </li>
        <li>
          <strong>Apple y Google:</strong> la app consulta App Store o Google Play para saber si hay una versión
          nueva y pedirte que actualices, y si tenés ReportAR Pro. No les mandamos tus reportes.
        </li>
        <li>
          <strong>Google AdMob:</strong> muestra los anuncios de la versión gratis, como se explica arriba.
        </li>
      </ul>
      <p>Algunos de estos proveedores están fuera de Argentina, así que los datos pueden transferirse a otros países.</p>

      <h2>Cuánto tiempo los guardamos</h2>
      <p>
        Guardamos los reportes y sus fotos mientras el servicio funcione, porque sirven de historial para la
        comunidad y los municipios, salvo que pidas borrarlos. Los datos guardados en tu teléfono (“Mis
        reportes”) se borran al deslizarlos en la app o al desinstalarla.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Podés pedir acceder, corregir o borrar un reporte y su foto escribiendo a {mail} con el código del
        reporte. Respondemos dentro de los 10 días hábiles. Si no quedás conforme, podés reclamar ante la
        Agencia de Acceso a la Información Pública (AAIP), autoridad de control de la Ley 25.326.
      </p>

      <h2>Permisos de la app</h2>
      <ul>
        <li><strong>Ubicación:</strong> opcional, solo para “Mi ubicación”.</li>
        <li><strong>Cámara:</strong> opcional, solo para sacar la foto del reporte.</li>
        <li><strong>Fotos:</strong> se usa el selector del sistema; la app solo ve la foto que elegís.</li>
      </ul>
      <p>Podés negar cualquiera de estos permisos y seguir usando la app.</p>

      <h2>Menores de edad</h2>
      <p>ReportAR no está dirigido a menores de 13 años y no recolectamos datos de ellos a sabiendas.</p>

      <h2>Seguridad</h2>
      <p>
        Las conexiones usan HTTPS. Las fotos se guardan en almacenamiento privado y se muestran con enlaces
        temporales. Ningún sistema es infalible, pero limitamos los datos que guardamos al mínimo.
      </p>

      <h2>Cambios</h2>
      <p>
        Si cambiamos esta política, actualizamos la fecha de arriba. Si el cambio es importante, lo vamos a
        avisar en la app.
      </p>
    </>
  );
}
