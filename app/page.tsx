import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Link from "next/link";
import { Brand } from "@/components/brand";
import { City } from "@/components/landing/city";
import styles from "@/components/landing/landing.module.css";
import { CityScene, FloodScene } from "@/components/landing/scenes";
import { Steps } from "@/components/landing/steps";

// Archivo is Argentine, by Omnibus-Type. Its wide cut is for headings.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

const title = "ReportAR | Avisá lo que anda mal en tu calle";
const description = "App gratis para iPhone: marcás en un mapa un bache, una luz que no anda, basura o una calle inundada, y los demás vecinos lo ven.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.reportar.site"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "ReportAR", locale: "es_AR", type: "website", images: [{ url: "/compartir-descargar.jpg", width: 1200, height: 630, alt: "ReportAR: avisá lo que anda mal en tu calle" }] },
  twitter: { card: "summary_large_image" },
};

const emergencies = [
  ["911", "Emergencias"],
  ["100", "Bomberos"],
  ["103", "Defensa Civil"],
  ["106", "Prefectura, en el río"],
];

function Download({ children = "Descargar para iPhone", className = "" }: { children?: React.ReactNode; className?: string }) {
  return <a href="/app" className={`${styles.download} ${className}`}>{children}</a>;
}

export default function HomePage() {
  return (
    <div className={`${styles.page} ${archivo.variable}`}>
      <div className={styles.hero}>
        <header className={styles.header}>
          <Brand />
          <nav aria-label="Principal"><a href="#como">Cómo funciona</a><a href="#preguntas">Preguntas</a></nav>
        </header>
        <div className={styles.heroBody}>
          <div className={styles.intro}>
            <h1>Avisá lo que anda mal en tu calle</h1>
            <p>Lo marcás en el mapa y los demás vecinos lo ven. Es gratis y no necesitás una cuenta.</p>
            <Download />
          </div>
          <City><CityScene /></City>
        </div>
      </div>

      <main>
        <section id="como" className={styles.how}>
          <h2>Avisar lleva tres pasos</h2>
          <Steps />
        </section>

        <section className={styles.flood}>
          <div className={styles.floodText}>
            <h2>Cuando se inunda, el mapa muestra dónde</h2>
            <p>Los vecinos marcan calles con agua, desagües tapados y zonas donde el agua sube. Si te quedás sin señal, tu aviso se guarda y sale cuando vuelve.</p>
            <p>También ves las alertas del Servicio Meteorológico Nacional, separadas de lo que avisan los vecinos.</p>
          </div>
          <FloodScene />
        </section>

        <section id="preguntas" className={styles.questions}>
          <h2>Antes de descargarla</h2>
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
          <div className={styles.avenue} aria-hidden="true">
            <svg viewBox="0 0 260 104" className={styles.colectivo}>
              <rect x="4" y="6" width="252" height="76" rx="13" fill="#f5cf74" /><path d="M4 54h252v15a13 13 0 0 1-13 13H17A13 13 0 0 1 4 69z" fill="#123a38" />
              <path d="M18 19h36v27H18zM61 19h36v27H61zM104 19h36v27h-36zM190 19h24v56h-24zM221 19h32v34h-32z" fill="#cdeaf0" /><path d="M147 19h36v27h-36z" fill="#cdeaf0" /><path d="M202 19v56" stroke="#123a38" strokeWidth="2.5" />
              {[56, 206].map((x) => <g key={x} className={styles.wheel}><circle cx={x} cy="84" r="17" fill="#10201f" /><circle cx={x} cy="84" r="8" fill="#b9cbc7" /><path d={`M${x} 77v14M${x - 7} 84h14`} stroke="#10201f" strokeWidth="2.5" /></g>)}
            </svg>
          </div>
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
