import { materials, type Id, type Mix, type Observation } from "./workshop";
export type BenchSceneProps = {
  mix: Mix;
  result: Observation;
  angle: number;
  frame: number;
};
const repeat = (n: number, draw: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => draw(i)).join("");
const svg = (w: number, h: number, art: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${art}</svg>`;
export function vial(id: Id) {
  const v = materials[id],
    color = v.color;
  const shape = v.density
    ? "M20 11h12v10l11 19q4 8-5 8H14q-9 0-5-8l11-19Z"
    : "M12 15h28l3 6v22q0 5-6 5H15q-6 0-6-5V21Z";
  return svg(
    52,
    53,
    `<ellipse cx="26" cy="48" rx="21" ry="3" fill="#b6c9de" opacity=".55"/>
 <path d="${shape}" fill="#fafdff" stroke="#395478" stroke-width="2"/>
 <path d="${v.density ? "M17 31Q25 27 35 31L42 42Q43 46 38 46H14Q9 46 10 42Z" : "M11 31Q17 31 24 27T41 31V43Q41 46 37 46H15Q11 46 11 43Z"}" fill="${color}"/>
 <path d="M14 43h24" stroke="#1e3a62" stroke-width="3" opacity=".14" stroke-linecap="round"/>
 <rect x="${v.density ? 16 : 9}" y="${v.density ? 5 : 8}" width="${v.density ? 20 : 34}" height="8" rx="3" fill="#285171"/>
 <path d="M19 7h6" stroke="#a8def2" stroke-width="2" stroke-linecap="round"/>
 <circle cx="21" cy="36" r="3" fill="#fff" opacity=".75"/><circle cx="27" cy="31" r="1.7" fill="white"/>`,
  );
}
const star = (x: number, y: number, n: number, c: string) =>
  `<path transform="translate(${x} ${y}) scale(${n})" d="M0 -9Q1 -1 9 0Q1 1 0 9Q-1 1 -9 0Q-1 -1 0 -9" fill="${c}"/>`;
export function benchDrawing({ mix, result: r, frame: t }: BenchSceneProps) {
  const h = r.fill ? 14 + 98 * r.fill : 0,
    y = 185 - h;
  const wobble = Math.sin(t * 19) * (1 - t) * 12;
  const palette = ["#70f6db", "#ffcb5d", "#fa829b", "#a7a1ff"];
  const foam = r.effect === "smile" || r.effect === "foam";
  const magic = r.effect === "smile" || r.effect === "wave";
  const cloudY = Math.max(49, Math.min(y - 16, 82)) + Math.pow(1 - t, 2) * 70;
  return svg(
    460,
    260,
    `
 <defs>
 <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#befaff" stop-opacity=".42"/><stop offset=".28" stop-color="#75e4ff" stop-opacity=".08"/><stop offset=".89" stop-color="#62b1db" stop-opacity=".19"/><stop offset="1" stop-color="#addbff" stop-opacity=".5"/></linearGradient>
 <radialGradient id="light"><stop offset="0" stop-color="#23778a"/><stop offset="1" stop-color="#12304b"/></radialGradient>
 </defs>
 <rect width="460" height="260" fill="url(#light)"/>
 ${repeat(11, (i) => `<path d="M0 ${i * 22}H460" stroke="#8cedee" opacity=".065"/>`)}
 ${repeat(21, (i) => `<path d="M${i * 22} 0V220" stroke="#8cedee" opacity=".065"/>`)}
 <path d="M0 191H460V260H0Z" fill="#1e4560"/><path d="M0 192H460" stroke="#46839c" stroke-width="2"/>
 <ellipse cx="230" cy="241" rx="129" ry="11" fill="#102c43"/>
 <g transform="translate(30 0)">
 ${repeat(3, (i) => `<g transform="translate(${i * 29} ${i === 1 ? 12 : 0})"><rect x="9" y="95" width="19" height="88" rx="9" stroke="#9ccadb" stroke-width="2" fill="url(#glass)"/><rect x="11" y="${123 + i * 7}" width="15" height="${58 - i * 7}" rx="7" fill="${palette[i]}"/><rect x="6" y="91" width="25" height="7" rx="3" fill="#b9edfb"/><path d="M14 103V159" stroke="white" opacity=".7" stroke-width="2"/></g>`)}
 <path d="M3 197V143H92V197" fill="none" stroke="#7196ac" stroke-width="7"/><rect y="136" width="96" height="10" rx="4" fill="#abcedd"/><rect y="193" width="96" height="8" rx="4" fill="#afcfe2"/></g>
 <g transform="translate(335 88)"><path d="M31 10H55V51L81 98Q86 110 73 110H13Q0 110 5 98L31 51Z" fill="url(#glass)" stroke="#b6e6f3" stroke-width="3"/>
 <path d="M21 76Q33 66 64 76L79 101Q80 107 72 107H13Q6 107 8 101Z" fill="#a48af2"/><rect x="26" y="5" width="34" height="9" rx="4" fill="#d4edfa"/><rect x="31" y="0" width="24" height="7" rx="2" fill="#ffbe67"/><path d="M37 20V53L18 90" stroke="#fff" opacity=".5" stroke-width="4" stroke-linecap="round" fill="none"/></g>
 <rect x="129" y="204" width="202" height="37" rx="12" fill="#84acc3"/><rect x="129" y="201" width="202" height="35" rx="12" fill="#c9e7f5"/>
 <rect x="151" y="187" width="158" height="18" rx="7" fill="#668ba8"/><ellipse cx="230" cy="190" rx="79" ry="12" fill="#c4e1ec"/>
 <rect x="174" y="210" width="108" height="18" rx="5" fill="#173c56"/>${repeat(12, (i) => `<rect x="${182 + i * 8}" y="214" width="5" height="10" rx="1.5" fill="${i < r.fill * 12 ? "#3eedc4" : "#315971"}"/>`)}
 <circle cx="304" cy="219" r="6" fill="#f6a324"/>
 <path d="M166 58L173 70V178Q173 194 230 194T287 178V70L298 58Z" fill="url(#glass)" stroke="#c0f7ff" stroke-width="3"/>
 ${
   h
     ? `<path d="M176 ${y}Q208 ${y + wobble} 230 ${y}T284 ${y}V178Q284 191 230 191T176 178Z" fill="${r.color}" opacity=".94"/>
 <ellipse cx="230" cy="${y}" rx="54" ry="6" fill="${r.color}"/>
 ${r.layered ? `<rect x="176" y="${y}" width="108" height="${Math.max(6, h * r.oilFraction)}" fill="#ffc245"/><ellipse cx="230" cy="${y}" rx="54" ry="6" fill="#ffdf6a"/>` : ""}
 <ellipse cx="230" cy="${y}" rx="54" ry="6" fill="white" opacity=".24"/>`
     : ""
 }
 ${r.dyes.length > 1 && (!mix.mixed || t < 1) ? repeat(14, (i) => `<circle cx="${230 + Math.cos(i * 2.4 + t * 12) * 42}" cy="${y + ((i * 17 + t * 32) % Math.max(4, h - 3))}" r="${(4 + (i % 4)) * (1 - t * 0.6)}" fill="${materials[r.dyes[i % r.dyes.length]].color}"/>`) : ""}
 ${r.grains.map((k, j) => repeat(5, (i) => `<circle cx="${186 + ((i * 19 + j * 11) % 90)}" cy="${materials[k].kind === "float" && r.volume ? y - 2 : 180 - ((i * 11 + j * 17) % Math.min(h, 23)) - Math.abs(wobble) * i}" r="${3 + (i % 3)}" fill="${materials[k].color}"/>`)).join("")}
 <path d="M184 74V165" stroke="white" stroke-width="6" stroke-linecap="round" opacity=".48"/>
 ${repeat(10, (i) => `<path d="M${i % 2 ? 265 : 254} ${78 + i * 10}H278" stroke="#ecfcff" stroke-width="2"/>`)}
 <ellipse cx="230" cy="58" rx="65" ry="8" fill="url(#glass)" stroke="#c0f7ff" stroke-width="3"/>
 ${foam ? repeat(18, (i) => `<circle cx="${187 + ((i * 29) % 85)}" cy="${y - ((i * 31 + t * 93) % Math.max(24, y - 35))}" r="${3 + (i % 7)}" stroke="white" stroke-width="1.5" fill="#afffeb" fill-opacity=".44"/>`) : ""}
 ${
   magic
     ? repeat(17, (i) => {
         const a = i * 2.4,
           rad = (1 - (1 - t) ** 3) * (72 + (i % 5) * 12);
         return star(
           230 + Math.cos(a) * rad,
           85 + Math.sin(a) * rad * 0.68,
           0.7 + (i % 3) * 0.4,
           palette[i % 4],
         );
       })
     : ""
 }
 ${r.effect === "wave" ? repeat(3, (i) => `<ellipse cx="230" cy="${cloudY}" rx="${(60 + i * 26) * (0.3 + t * 0.7)}" ry="${13 + i * 7}" fill="none" stroke="${palette[i]}" stroke-width="3" opacity=".8"/>`) : ""}
 ${
   r.effect === "smile"
     ? `<g transform="translate(230 ${cloudY}) rotate(${wobble})"><path d="M-30 19a18 18 0 0 1 -3 -36a19 19 0 0 1 32 -10a22 22 0 0 1 39 13a17 17 0 0 1 -3 33Z" fill="#fffdf4" stroke="#77e4cf" stroke-width="2"/>
 <circle cx="-14" cy="-6" r="4" fill="#152e49"/><circle cx="15" cy="-6" r="4" fill="#152e49"/><path d="M0 5Q-10 -2 -16 6L-25 4Q-18 21 0 10Q17 21 25 4L17 6Q8 -2 0 5" fill="#17334b"/><circle cx="-33" cy="2" r="5" fill="#ff9db4"/><circle cx="33" cy="2" r="5" fill="#ff9db4"/></g>`
     : ""
 }
 ${star(114, 50, 1.1, "#ffd067")}${star(344, 63, 0.8, "#a0ffe5")}`,
  );
}
