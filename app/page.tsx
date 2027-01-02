import type { Metadata } from "next";
import { Overpass } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { Brand } from "@/components/brand";
import { City } from "@/components/landing/city";
import styles from "@/components/landing/landing.module.css";

// Drawn from the lettering of road signs.
const overpass = Overpass({ subsets: ["latin"], variable: "--font-sign", display: "swap" });

const title = "ReportAR | Avisá lo que anda mal en tu calle";
const description = "App gratis para iPhone: marcás en un mapa un bache, una luz que no anda, basura o una calle inundada, y los demás vecinos lo ven.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.reportar.site"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "ReportAR", locale: "es_AR", type: "website", images: [{ url: "/compartir.jpg", width: 1200, height: 630, alt: "ReportAR: avisá lo que anda mal en tu calle" }] },
  twitter: { card: "summary_large_image" },
};

const emergencies = [
  ["911", "Emergencias"],
  ["100", "Bomberos"],
  ["103", "Defensa Civil"],
  ["106", "Prefectura, en el río"],
];

function Download({ children = "Bajar para iPhone", className = "" }: { children?: React.ReactNode; className?: string }) {
  return <a href="/app" className={`${styles.download} ${className}`}>{children}</a>;
}

export default function HomePage() {
  return (
    <div className={`${styles.page} ${overpass.variable}`}>
      <div className={styles.hero}>
        <header className={styles.header}>
          <Brand inverse />
          <nav aria-label="Principal"><a href="#como">Cómo funciona</a><a href="#preguntas">Preguntas</a></nav>
        </header>
        <div className={styles.heroBody}>
          <div className={styles.intro}>
            <h1>Avisá lo que anda mal en tu calle</h1>
            <p>Lo marcás en el mapa y los demás vecinos lo ven. Es gratis y no necesitás una cuenta.</p>
            <Download />
          </div>
          <City />
        </div>
      </div>

      <main>
        <section id="como" className={styles.how}>
          <Image src="/app-nuevo-reporte.webp" alt="Pantalla de la app para hacer un reporte: se elige el tipo de problema, se describe y se marca el lugar." width={644} height={1400} className={styles.phone} sizes="(max-width: 800px) 70vw, 340px" />
          <div>
            <h2>Avisar lleva tres pasos</h2>
            <ol className={styles.route}>
              <li><h3>Elegí qué pasa</h3><p>Un bache, una luz, basura, un árbol, una inundación o un robo. Contalo con tus palabras.</p></li>
              <li><h3>Marcá dónde</h3><p>Usá tu ubicación, escribí la dirección o tocá el mapa. Si querés, sumá una foto.</p></li>
              <li><h3>Seguilo</h3><p>Te damos un código para ver en qué estado está tu reporte.</p></li>
            </ol>
          </div>
        </section>

        <section className={styles.flood}>
          <div className={styles.floodText}>
            <h2>Cuando se inunda, el mapa muestra dónde</h2>
            <p>Los vecinos marcan calles con agua, desagües tapados y zonas donde el agua sube. Si te quedás sin señal, tu aviso se guarda y sale cuando vuelve.</p>
            <p>También ves las alertas del Servicio Meteorológico Nacional, separadas de lo que avisan los vecinos.</p>
          </div>
          <svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice" className={styles.houses} aria-hidden="true">
            <g className={styles.facades}>
              <path d="M-400 260V96h130v-22h96v186zM-164 260V128h104l30-34 30 34v132zM10 260V70h150v190zM170 260V134h124v126zM304 260v-98l62-44 62 44v98zM438 260V46h112v214zM560 260V122h150v138zM720 260v-88l56-42 56 42v88zM842 260V84h134v176zM986 260V140h112v120zM1108 260v-96l58-44 58 44v96zM1234 260V60h126v200zM1370 260V120h230v140z" />
            </g>
            <g className={styles.windows}>
              <path d="M34 96h28v34H34zM108 96h28v34h-28zM34 150h28v34H34zM462 72h22v30h-22zM504 72h22v30h-22zM462 122h22v30h-22zM504 122h22v30h-22zM592 148h34v28h-34zM650 148h34v28h-34zM866 110h30v34h-30zM922 110h30v34h-30zM200 158h26v28h-26zM246 158h26v28h-26zM1014 162h24v28h-24zM1052 162h24v28h-24zM356 158h22v26h-22zM766 166h22v26h-22zM1156 158h22v26h-22zM1258 88h26v32h-26zM1310 88h26v32h-26zM-140 156h28v28h-28zM-246 110h28v32h-28z" />
            </g>
            <path className={styles.level} d="M-400 206q25-9 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0V260H-400z" />
          </svg>
        </section>

        <section id="preguntas" className={styles.questions}>
          <h2>Antes de bajarla</h2>
          <dl>
            <div><dt>¿Cuánto sale?</dt><dd>Nada. La app tiene anuncios. Si no los querés ver, hay una suscripción de US$ 1,99 por mes que los saca y suma extras.</dd></div>
            <div><dt>¿Se ve quién avisó?</dt><dd>No. No te pedimos una cuenta y tu nombre no aparece en el mapa.</dd></div>
            <div><dt>¿Lo van a arreglar?</dt><dd>Eso depende de cada municipio. ReportAR hace que el problema se vea, pero no es un canal oficial.</dd></div>
            <div><dt>¿Hay para Android?</dt><dd>Todavía no. Por ahora está para iPhone.</dd></div>
          </dl>
        </section>

        <section className={styles.emergency}>
          <h2>Si hay peligro, llamá primero</h2>
          <ul>{emergencies.map(([number, name]) => <li key={number}><a href={`tel:${number}`}><b>{number}</b><span>{name}</span></a></li>)}</ul>
        </section>

        <section className={styles.last}>
          <h2>¿Qué hay para avisar en tu cuadra?</h2>
          <Download />
        </section>
      </main>

      <footer className={styles.footer}>
        <Link href="/privacidad">Privacidad</Link>
        <Link href="/terminos">Condiciones de uso</Link>
        <Link href="/soporte">Soporte</Link>
      </footer>
    </div>
  );
}
