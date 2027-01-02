import styles from "./landing.module.css";
import { area, at, Box, type Building, Flat, Lamp, line, Tree, Vehicle } from "./iso";

const SIZE = 682;
const sidewalk = { side: 5, z: 5, fill: "#e9f1ed", edge: "#c3d3cc", edgeDark: "#aabdb5" };
const byDepth = (a: Building, b: Building) => a.x + a.y + (a.w + a.d) / 2 - (b.x + b.y + (b.w + b.d) / 2);

const north: Building[] = [
  { x: 72, y: 72, w: 92, d: 92, h: 205, paint: "sky", floors: 8, tank: true },
  { x: 176, y: 72, w: 104, d: 78, h: 128, paint: "white", floors: 5, tank: true },
  { x: 72, y: 176, w: 78, d: 104, h: 140, paint: "brick", floors: 5 },
  { x: 162, y: 162, w: 118, d: 118, h: 86, paint: "mustard", floors: 3, tank: true, door: true },
];
const east: Building[] = [
  { x: 402, y: 72, w: 66, d: 88, h: 48, paint: "rose", floors: 2, door: true },
  { x: 480, y: 72, w: 130, d: 76, h: 98, paint: "teal", floors: 4, tank: true },
  { x: 402, y: 172, w: 92, d: 106, h: 38, paint: "white", door: true, tank: true },
  { x: 506, y: 160, w: 104, d: 118, h: 52, paint: "brick", floors: 2, door: true },
];
const west: Building[] = [
  { x: 72, y: 402, w: 76, d: 66, h: 66, paint: "white", floors: 2, tank: true },
  { x: 72, y: 480, w: 88, d: 118, h: 50, paint: "teal", floors: 2, door: true },
  { x: 160, y: 402, w: 118, d: 84, h: 42, paint: "rose", door: true },
  { x: 172, y: 498, w: 106, d: 100, h: 34, paint: "mustard", door: true, tank: true },
];

const Block = ({ buildings, from }: { buildings: Building[]; from: number }) => <>{[...buildings].sort(byDepth).map((building, i) => <Box key={`${building.x}-${building.y}`} {...building} order={from + i} />)}</>;

const [bagsX, bagsY] = at(206, 612, 5);

/** A street corner with five things to report: pothole, dead lamp, rubbish, flood and fallen tree. */
export function CityScene() {
  return (
    <svg viewBox="-610 -190 1220 940" className={styles.scene} aria-hidden="true">
      <ellipse cx="0" cy="405" rx="560" ry="310" fill="#12333f" opacity=".12" />
      <Flat x={0} y={0} w={SIZE} d={SIZE} side={34} fill="#5d7f80" edge="#a77d5c" edgeDark="#865f43" />
      <path fill="none" stroke="#f7fbf9" strokeOpacity=".8" strokeWidth="3" strokeDasharray="15 13" d={line([[341, 8], [341, 282]]) + line([[341, 402], [341, 676]]) + line([[8, 341], [282, 341]]) + line([[402, 341], [676, 341]])} />
      {/* Zebra crossings */}
      <path fill="#f7fbf9" opacity=".85" d={[302, 318, 334, 350, 366].map((s) => area([[s, 270], [s + 9, 270], [s + 9, 288], [s, 288]]) + area([[s, 394], [s + 9, 394], [s + 9, 412], [s, 412]]) + area([[270, s], [288, s], [288, s + 9], [270, s + 9]]) + area([[394, s], [412, s], [412, s + 9], [394, s + 9]])).join("")} />

      <Flat x={60} y={60} w={232} d={232} {...sidewalk} />
      <Block buildings={north} from={0} />
      <Flat x={60} y={390} w={232} d={232} {...sidewalk} />
      <Tree x={288} y={408} size={0.72} />
      <Block buildings={west} from={4} />
      <Lamp x={286} y={286} />
      <Tree x={286} y={560} size={0.72} tone={1} />

      {/* Pothole */}
      <g transform={`translate(${at(318, 486).join(" ")})`}>
        <path fill="#8ca5a4" d="M-34 2c0-11 14-20 31-20 20-2 38 7 38 19 1 12-15 19-33 19-20 1-37-6-36-18z" />
        <path fill="#1c3436" d="M-25 2c0-8 11-14 24-14 15-1 28 5 27 13 1 9-11 13-24 13-15 1-28-4-27-12z" />
        <path fill="#3e5c5d" d="M-22 5c5 7 14 9 24 8 12 0 21-4 23-10-6 4-14 5-23 5-10 1-18 0-24-3z" />
      </g>

      <Vehicle className={styles.car} length={46} width={25} height={20} paint="white" axis="y" />

      {/* Water over the street */}
      <g>
        <path className={styles.water} d={`M${at(440, 296).join(" ")}Q${at(520, 284).join(" ")} ${at(600, 295).join(" ")}T${at(676, 300).join(" ")}L${at(676, 384).join(" ")}Q${at(600, 398).join(" ")} ${at(530, 387).join(" ")}T${at(434, 380).join(" ")}Q${at(418, 340).join(" ")} ${at(440, 296).join(" ")}Z`} />
        {[[470, 322], [548, 352], [612, 318]].map(([x, y], i) => <ellipse key={x} cx={at(x, y)[0]} cy={at(x, y)[1]} rx="30" ry="14" className={styles.ring} style={{ animationDelay: `${i * -1.1}s` }} />)}
      </g>

      <Flat x={390} y={60} w={232} d={232} {...sidewalk} />
      <Block buildings={east} from={6} />
      <Lamp x={398} y={286} off />

      {/* Plaza */}
      <Flat x={390} y={390} w={232} d={232} {...sidewalk} />
      <Flat x={402} y={402} w={208} d={208} z={6} fill="#8fcb8b" />
      <path fill="none" stroke="#f0e2bd" strokeWidth="15" d={line([[404, 404, 6], [608, 608, 6]]) + line([[608, 404, 6], [404, 608, 6]])} />
      <g transform={`translate(${at(506, 506, 6).join(" ")})`}>
        <ellipse rx="42" ry="24" fill="#f0e2bd" /><path fill="#9db8b6" d="M-27-5v7a27 15 0 0 0 54 0v-7z" /><ellipse cy="-5" rx="27" ry="15" fill="#d8e6e3" /><ellipse cy="-5" rx="21" ry="11" fill="#58b4dc" />
        <path className={styles.fountain} fill="none" stroke="#e6f7ff" strokeWidth="3" strokeLinecap="round" d="M0-7v-24M0-29q-10-4-12 17M0-29q10-4 12 17" />
      </g>
      <Tree x={506} y={424} size={0.95} tone={1} /><Tree x={424} y={506} size={0.95} />
      <Tree x={590} y={470} size={0.8} tone={2} /><Tree x={470} y={590} size={0.85} tone={1} />
      <Tree x={588} y={548} size={1} /><Tree x={548} y={592} size={0.9} tone={2} />

      {/* Rubbish */}
      <g transform={`translate(${bagsX} ${bagsY})`}>
        <ellipse cy="2" rx="34" ry="11" fill="#12333f" opacity=".2" />
        <path fill="#263c44" d="M-31 1c-4-17 5-26 14-29 9 3 17 12 14 29-8 6-20 6-28 0z" /><path fill="#1a2c33" d="M2 1c-4-15 4-22 12-25 9 3 16 10 13 25-7 6-18 6-25 0z" /><path fill="#3a5660" d="M-14 7c-4-15 4-23 12-25 9 2 16 10 13 25-7 6-18 6-25 0z" />
        <path fill="none" stroke="#7f9ba4" strokeWidth="2.5" strokeLinecap="round" d="M-21-27l8-3M10-23l8-3M-6-17l8-3" />
      </g>

      {/* Fallen tree */}
      <g transform={`translate(${at(648, 470).join(" ")})`}>
        <ellipse cy="5" rx="42" ry="13" fill="#12333f" opacity=".2" /><path d="M30 18-8-2" stroke="#7d5a42" strokeWidth="9" strokeLinecap="round" />
        <circle cx="-18" cy="-8" r="19" fill="#3a8a5c" /><circle cx="-5" cy="-16" r="13" fill="#4f9a6a" /><circle cx="-26" cy="-15" r="11" fill="#5fb37c" />
      </g>

      <Vehicle className={styles.bus} length={104} width={32} height={40} paint="mustard" axis="x" />
      <g className={styles.cloud} fill="#fff"><path d="M-64 18a20 20 0 0 1 6-39 33 33 0 0 1 62-6 26 26 0 0 1 40 22 13 13 0 0 1 4 23z" /></g>
    </svg>
  );
}

const row: Building[] = [
  { x: 30, y: 24, w: 104, d: 96, h: 62, paint: "rose", floors: 2, door: true },
  { x: 146, y: 24, w: 92, d: 96, h: 96, paint: "white", floors: 3, tank: true, door: true },
  { x: 250, y: 24, w: 122, d: 96, h: 56, paint: "mustard", floors: 2, door: true },
  { x: 384, y: 24, w: 88, d: 96, h: 74, paint: "teal", floors: 2, tank: true, door: true },
  { x: 484, y: 24, w: 110, d: 96, h: 58, paint: "brick", floors: 2, door: true },
];

/** The same street with the water up to the doors. It rises as the section comes into view. */
export function FloodScene() {
  const w = 624, d = 250, deep = 24;
  return (
    <svg viewBox="-235 -75 800 580" className={styles.floodScene} aria-hidden="true">
      <Flat x={0} y={0} w={w} d={d} side={30} fill="#5d7f80" edge="#a77d5c" edgeDark="#865f43" />
      <Flat x={12} y={12} w={w - 24} d={128} {...sidewalk} />
      {row.map((building, i) => <Box key={building.x} {...building} order={i} />)}
      <Lamp x={240} y={134} /><Tree x={378} y={132} size={0.85} tone={1} /><Tree x={138} y={132} size={0.8} />
      <g transform={`translate(${at(430, 176).join(" ")})`}><Vehicle length={50} width={27} height={24} paint="white" axis="x" /></g>
      <g className={styles.tide}>
        <path fill="#2e86b5" opacity=".72" d={area([[0, d, deep], [w, d, deep], [w, d, -14], [0, d, -14]])} />
        <path fill="#226d97" opacity=".8" d={area([[w, 0, deep], [w, d, deep], [w, d, -14], [w, 0, -14]])} />
        <path fill="#5db4dd" opacity=".62" d={area([[0, 120, deep], [w, 120, deep], [w, d, deep], [0, d, deep]])} />
        {[[90, 190], [250, 205], [352, 168], [560, 200]].map(([x, y], i) => <ellipse key={x} cx={at(x, y, deep)[0]} cy={at(x, y, deep)[1]} rx="34" ry="15" className={styles.ring} style={{ animationDelay: `${i * -0.9}s` }} />)}
      </g>
    </svg>
  );
}
