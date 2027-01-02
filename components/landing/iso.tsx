import styles from "./landing.module.css";

/** Small kit to draw a city in isometric view. x goes down to the right, y down to the left, z up. */
const COS = 0.866, SIN = 0.5;
const n = (value: number) => Math.round(value * 10) / 10;
export const at = (x: number, y: number, z = 0): [number, number] => [n((x - y) * COS), n((x + y) * SIN - z)];
const poly = (points: [number, number, number?][]) => points.map(([x, y, z]) => at(x, y, z).join(" ")).join("L");
const shape = (points: [number, number, number?][]) => `M${poly(points)}Z`;

/** Roof, left wall and right wall of each paint. */
const paints = {
  white: ["#ffffff", "#dfe9e5", "#bfd0ca"],
  brick: ["#d98b6c", "#c26f50", "#9f563c"],
  mustard: ["#f5cf74", "#e5b64c", "#c29434"],
  teal: ["#4fa698", "#2f8578", "#20695e"],
  sky: ["#a9d3e6", "#83b9d2", "#6199b4"],
  rose: ["#f3c8bb", "#e3a997", "#c48a78"],
} as const;
export type Paint = keyof typeof paints;

export type Building = { x: number; y: number; w: number; d: number; h: number; paint: Paint; floors?: number; tank?: boolean; door?: boolean };

export function Box({ x, y, w, d, h, paint, floors = 1, tank, door, order = 0 }: Building & { order?: number }) {
  const [roof, left, right] = paints[paint];
  const windows: string[] = [], lit: string[] = [];
  const step = h / floors, high = Math.min(step * 0.46, 17);
  const openings = (length: number, wall: (offset: number, z: number) => [number, number, number], seed: number) => {
    const count = Math.max(1, Math.floor(length / 24)), gap = length / count;
    for (let floor = 0; floor < floors; floor++) for (let i = 0; i < count; i++) {
      const start = i * gap + gap * 0.27, end = start + gap * 0.46, z = floor * step + step * 0.32;
      if (door && floor === 0 && i === 0) { windows.push(shape([wall(start, 0), wall(end, 0), wall(end, high + step * 0.3), wall(start, high + step * 0.3)])); continue; }
      ((floor * 5 + i * 3 + seed) % 7 === 0 ? lit : windows).push(shape([wall(start, z), wall(end, z), wall(end, z + high), wall(start, z + high)]));
    }
  };
  openings(w, (o, z) => [x + o, y + d, z], x);
  openings(d, (o, z) => [x + w, y + o, z], y + 2);
  const [tx, ty] = at(x + w * 0.36, y + d * 0.36, h);
  return (
    <g className={styles.building} style={{ animationDelay: `${order * 45}ms` }}>
      <path fill={left} d={shape([[x, y + d], [x + w, y + d], [x + w, y + d, h], [x, y + d, h]])} />
      <path fill={right} d={shape([[x + w, y], [x + w, y + d], [x + w, y + d, h], [x + w, y, h]])} />
      <path fill={roof} d={shape([[x, y, h], [x + w, y, h], [x + w, y + d, h], [x, y + d, h]])} />
      <path fill={left} opacity=".55" d={shape([[x + 5, y + 5, h], [x + w - 5, y + 5, h], [x + w - 5, y + d - 5, h], [x + 5, y + d - 5, h]])} />
      <path fill="#1d4a4a" opacity=".72" d={windows.join("")} />
      <path fill="#ffe08a" d={lit.join("")} />
      {/* The water tank on the roof, as on any Argentine house. */}
      {tank && <g><path fill="#6f8f98" d={`M${tx - 9} ${ty - 15}v13a9 5 0 0 0 18 0v-13z`} /><ellipse cx={tx} cy={ty - 15} rx="9" ry="5" fill="#a9c4cb" /></g>}
    </g>
  );
}

export function Flat({ x, y, w, d, z = 0, side = 0, fill, edge, edgeDark }: { x: number; y: number; w: number; d: number; z?: number; side?: number; fill: string; edge?: string; edgeDark?: string }) {
  return (
    <>
      {side > 0 && <path fill={edge} d={shape([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z - side], [x, y + d, z - side]])} />}
      {side > 0 && <path fill={edgeDark} d={shape([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z - side], [x + w, y, z - side]])} />}
      <path fill={fill} d={shape([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]])} />
    </>
  );
}

export function Tree({ x, y, size = 1, tone = 0 }: { x: number; y: number; size?: number; tone?: number }) {
  const [cx, cy] = at(x, y, 4);
  // Lapachos in bloom among the green ones.
  const [dark, light] = [["#3a8a5c", "#5fb37c"], ["#d4699b", "#f09cc0"], ["#4f9a4f", "#86c26a"]][tone];
  return (
    <g transform={`translate(${cx} ${cy}) scale(${size})`}>
      <ellipse rx="17" ry="8" fill="#12333f" opacity=".16" />
      <path d="M-2.5 0h5v-20h-5z" fill="#7d5a42" />
      <g className={styles.crown} style={{ animationDelay: `${-((x * 7 + y * 3) % 40) / 10}s` }}><circle cy="-33" r="19" fill={dark} /><circle cx="-5" cy="-39" r="12" fill={light} /></g>
    </g>
  );
}

export function Lamp({ x, y, off }: { x: number; y: number; off?: boolean }) {
  const [cx, cy] = at(x, y, 4);
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <path d="M0 0v-62q0-8 8-8h8" fill="none" stroke="#2b4a4c" strokeWidth="3.5" strokeLinecap="round" />
      {!off && <path d="M8-67h18l16 66q-25 12-50 0z" fill="#ffe9a8" opacity=".38" />}
      <path d="M9-71h17l-3 6H12z" fill={off ? "#37484a" : "#ffd45e"} className={off ? styles.broken : undefined} />
    </g>
  );
}

/** A car or a bus that goes along one axis. */
export function Vehicle({ length, width, height, paint, axis, className }: { length: number; width: number; height: number; paint: Paint; axis: "x" | "y"; className?: string }) {
  const [roof, left, right] = paints[paint];
  const w = axis === "x" ? length : width, d = axis === "x" ? width : length, z = 5, h = z + height;
  const glass = h - height * 0.48, top = h - height * 0.12, inset = length * 0.1;
  const long: [number, number, number?][] = axis === "x"
    ? [[inset, d, glass], [w - inset, d, glass], [w - inset, d, top], [inset, d, top]]
    : [[w, inset, glass], [w, d - inset, glass], [w, d - inset, top], [w, inset, top]];
  const front: [number, number, number?][] = axis === "x"
    ? [[w, 4, glass], [w, d - 4, glass], [w, d - 4, top], [w, 4, top]]
    : [[4, d, glass], [w - 4, d, glass], [w - 4, d, top], [4, d, top]];
  return (
    <g className={className}>
      <path fill="#12333f" opacity=".28" d={shape([[-3, -3], [w + 5, -3], [w + 5, d + 5], [-3, d + 5]])} />
      <path fill={left} d={shape([[0, d, z], [w, d, z], [w, d, h], [0, d, h]])} />
      <path fill={right} d={shape([[w, 0, z], [w, d, z], [w, d, h], [w, 0, h]])} />
      <path fill={roof} d={shape([[0, 0, h], [w, 0, h], [w, d, h], [0, d, h]])} />
      <path fill="#163c44" d={shape(long) + shape(front)} />
    </g>
  );
}

export const line = (points: [number, number, number?][]) => `M${poly(points)}`;
export const area = shape;
