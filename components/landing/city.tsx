"use client";

import { useState } from "react";
import styles from "./landing.module.css";

/** A drawn corner of a city, seen from above. The reports are examples and say so. */
const examples = [
  { id: "bache", x: 400, y: 244, type: "Bache o vereda rota", text: "Hay un pozo grande antes de la esquina." },
  { id: "luz", x: 626, y: 348, type: "Alumbrado público", text: "La luz de la esquina no anda desde el martes." },
  { id: "basura", x: 262, y: 612, type: "Basura o limpieza", text: "Hace días que se junta basura en la vereda." },
  { id: "inundacion", x: 670, y: 530, type: "Inundación", text: "La calle está tapada de agua. No se puede pasar." },
  { id: "arbol", x: 172, y: 280, type: "Árboles y espacios verdes", text: "Se cayó una rama y corta la vereda." },
] as const;

const TILT = -14;
const streets = [-680, -410, -140, 130, 400, 670, 940, 1210, 1480, 1750];

/** Where a point of the tilted drawing ends up, in % of the square. */
function place(x: number, y: number) {
  const a = (TILT * Math.PI) / 180, dx = x - 400, dy = y - 400;
  return { left: `${(50 + (dx * Math.cos(a) - dy * Math.sin(a)) / 8).toFixed(3)}%`, top: `${(50 + (dx * Math.sin(a) + dy * Math.cos(a)) / 8).toFixed(3)}%` };
}

function Block({ x, y }: { x: number; y: number }) {
  // Roofs vary with the position, so every block looks different but the server and the browser draw the same.
  const k = Math.abs(Math.round(x / 270) * 7 + Math.round(y / 270) * 13) % 4;
  const w = 182, a = [60, 84, 104, 72][k], b = [96, 70, 88, 112][k];
  return (
    <g transform={`translate(${x + 44} ${y + 44})`}>
      <rect width={w} height={w} rx="9" className={styles.sidewalk} />
      <g className={styles.roofs}>
        <rect x="8" y="8" width={a} height={b} />
        <rect x={a + 12} y="8" width={w - a - 20} height={b - 24} />
        <rect x={a + 12} y={b - 12} width={w - a - 20} height={w - b + 4} />
        <rect x="8" y={b + 12} width={a} height={w - b - 20} />
      </g>
    </g>
  );
}

function Plaza({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x + 44} ${y + 44})`}>
      <rect width="182" height="182" rx="9" className={styles.grass} />
      <path d="M0 0 182 182M182 0 0 182" className={styles.path} />
      <circle cx="91" cy="91" r="24" className={styles.path} />
      {[[38, 84, 17], [91, 30, 16], [150, 88, 19], [88, 152, 17], [30, 132, 11], [130, 32, 11], [152, 138, 12]].map(([cx, cy, r]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} className={styles.tree} />)}
    </g>
  );
}

function Drawing() {
  return (
    <svg viewBox="0 0 800 800" className={styles.drawing} aria-hidden="true">
      <g transform={`rotate(${TILT} 400 400)`}>
        {streets.flatMap((x) => streets.map((y) => (x === -140 && y === 130) || (x === 940 && y === 400) ? <Plaza key={`${x},${y}`} x={x} y={y} /> : <Block key={`${x},${y}`} x={x} y={y} />))}
        <path className={styles.lanes} d={streets.map((s) => `M-900 ${s}H1900M${s} -900V1900`).join("")} />

        {/* Street lights: all on but one. */}
        {[[174, 174], [444, 174], [174, 444], [444, 444], [444, 626], [174, 626], [714, 174]].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}><circle cx={cx} cy={cy} r="40" className={styles.glow} /><circle cx={cx} cy={cy} r="5" className={styles.lamp} /></g>
        ))}
        <circle cx="626" cy="356" r="6" className={styles.lampOff} />

        {/* Pothole */}
        <path className={styles.holeEdge} d="M366 262c2-14 16-22 32-20 15-3 31 3 35 16 5 12-2 23-14 27-10 7-26 6-36 1-12-2-19-12-17-24z" />
        <path className={styles.hole} d="M375 264c3-9 13-13 24-12 11-2 22 2 25 10 3 8-3 15-11 17-8 5-19 4-26 0-8-1-14-7-12-15z" />

        {/* Rubbish */}
        <g className={styles.bags}>
          <path d="M240 634c-3-14 4-20 10-22 8 2 14 9 11 22-5 5-16 5-21 0z" />
          <path d="M259 640c-3-15 5-21 11-23 8 2 14 10 11 23-5 5-17 5-22 0z" />
          <path d="M278 633c-2-11 4-16 9-17 6 1 11 7 8 17-4 4-13 4-17 0z" />
        </g>

        {/* Flooded block */}
        <path className={styles.water} d="M634 462c12-9 22 5 36-3s24-4 36 5v78c0 12 12 20 11 45-1 20-11 24-11 38-13 9-24-3-36 4s-26 2-36-5v-40c0-14-14-22-12-44 2-18 12-22 12-34z" />
        <path className={styles.ripples} d="M648 500q11-7 22 0t22 0M648 590q11-7 22 0t22 0M644 614q11-7 22 0t22 0" />

        {/* Fallen branch */}
        <path className={styles.branch} d="M132 318l58-28m-34 17-4-20m18 12 14 14" />
        <g className={styles.leaves}><circle cx="192" cy="288" r="13" /><circle cx="180" cy="305" r="10" /><circle cx="152" cy="284" r="9" /></g>
      </g>
    </svg>
  );
}

export function City() {
  const [selected, setSelected] = useState<(typeof examples)[number]["id"]>("bache");
  const current = examples.find((example) => example.id === selected) ?? examples[0];
  return (
    <div className={styles.city}>
      <div className={styles.square}>
        <Drawing />
        {examples.map((example, index) => (
          <button
            key={example.id}
            type="button"
            className={styles.pin}
            style={{ ...place(example.x, example.y), animationDelay: `${300 + index * 70}ms` }}
            aria-pressed={example.id === selected}
            aria-label={`Ver ejemplo: ${example.type}`}
            onClick={() => setSelected(example.id)}
          >
            <svg viewBox="0 0 44 56" aria-hidden="true"><path d="M22 55C16 42 2 36 2 21a20 20 0 0 1 40 0c0 15-14 21-20 34z" /><circle cx="22" cy="21" r="8" /></svg>
          </button>
        ))}
      </div>
      <div className={styles.card} aria-live="polite">
        <div key={current.id} className={styles.cardText}>
          <strong>{current.type}</strong>
          <p>{current.text}</p>
        </div>
        <small>Es un ejemplo. Tocá otro punto del mapa.</small>
      </div>
    </div>
  );
}
