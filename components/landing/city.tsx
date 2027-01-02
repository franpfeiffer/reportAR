"use client";

import { useState } from "react";
import styles from "./landing.module.css";

/** Examples, and the card says so. Positions are % of the scene that comes as children. */
const examples = [
  { id: "bache", left: 38.1, top: 61, type: "Bache o vereda rota", text: "Hay un pozo grande antes de la esquina." },
  { id: "luz", left: 59.1, top: 48, type: "Alumbrado público", text: "La luz de la esquina no anda desde el martes." },
  { id: "basura", left: 20.9, top: 59.8, type: "Basura o limpieza", text: "Hace días que se junta basura en la vereda." },
  { id: "inundacion", left: 67.5, top: 67, type: "Inundación", text: "La calle está tapada de agua. No se puede pasar." },
  { id: "arbol", left: 61.4, top: 76.6, type: "Árboles y espacios verdes", text: "Se cayó un árbol y corta la calle." },
] as const;

export function City({ children }: { children: React.ReactNode }) {
  const [selected, setSelected] = useState<(typeof examples)[number]["id"]>("bache");
  const current = examples.find((example) => example.id === selected) ?? examples[0];
  return (
    <div className={styles.city}>
      <div className={styles.stage}>
        {children}
        {examples.map((example, index) => (
          <button
            key={example.id}
            type="button"
            className={styles.pin}
            style={{ left: `${example.left}%`, top: `${example.top}%`, animationDelay: `${700 + index * 90}ms` }}
            aria-pressed={example.id === selected}
            aria-label={`Ver ejemplo: ${example.type}`}
            onClick={() => setSelected(example.id)}
          >
            <svg viewBox="0 0 44 56" aria-hidden="true"><path d="M22 55C16 42 2 36 2 21a20 20 0 0 1 40 0c0 15-14 21-20 34z" /><circle cx="22" cy="21" r="8" /></svg>
          </button>
        ))}
      </div>
      <div className={styles.card} aria-live="polite">
        <div key={current.id} className={styles.cardText}><strong>{current.type}</strong><p>{current.text}</p></div>
        <small>Es un ejemplo. Tocá otro punto del mapa.</small>
      </div>
    </div>
  );
}
