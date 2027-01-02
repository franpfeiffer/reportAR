"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./landing.module.css";

const steps = [
  { title: "Elegí qué pasa", text: "Un bache, una luz, basura, un árbol, una inundación o un robo. Contalo con tus palabras.", image: "/app-1-que-pasa.webp", alt: "La app pregunta qué pasa y muestra los tipos de problema." },
  { title: "Marcá dónde", text: "Usá tu ubicación, escribí la dirección o tocá el mapa.", image: "/app-2-donde.webp", alt: "La app pide la dirección y muestra un mapa para marcar el lugar." },
  { title: "Sumá una foto y mandalo", text: "La foto es opcional. Te damos un código para ver en qué estado está tu reporte.", image: "/app-3-foto.webp", alt: "La app permite sacar una foto o elegirla de la galería antes de enviar." },
];

/** On a wide screen the phone stays still and changes screen as each step goes by. On a phone, each step has its own picture. */
export function Steps() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
    }, { rootMargin: "-45% 0px -45% 0px" });
    for (const item of list.current?.children ?? []) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.steps}>
      <div className={styles.phone} aria-hidden="true">
        {steps.map((step, index) => <Image key={step.image} src={step.image} alt="" width={644} height={1400} sizes="340px" data-active={index === active} />)}
      </div>
      <ol ref={list} className={styles.route}>
        {steps.map((step, index) => (
          <li key={step.title} data-step={index} data-active={index === active}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <div className={styles.crop}><Image src={step.image} alt={step.alt} width={644} height={1400} sizes="(max-width: 860px) 80vw, 1px" /></div>
          </li>
        ))}
      </ol>
    </div>
  );
}
