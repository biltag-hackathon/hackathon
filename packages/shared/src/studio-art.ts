import { palette, type Board } from "./games";
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none">${body}</svg>`;
const repeat = (n: number, fn: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => fn(i)).join("");
const star = (x: number, y: number, s: number) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10" fill="#ffe07a"/>`;
const cloud = (x: number, y: number, s: number) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0a13 13 0 0 1 14-14a21 21 0 0 1 40-2a16 16 0 0 1 24 14q3 6-4 6H5Q0 4 0 0" fill="#d8fffc" opacity=".85"/>`;
const fir = (x: number, y: number, s: number) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-33" stroke="#194663" stroke-width="6"/><path d="M-20-12 L0-58 20-12Z" fill="#058674"/><path d="M-15-33L0-72 15-33Z" fill="#00b98e"/><path d="M0-72L15-33H11L20-12H0" fill="#005674" opacity=".55"/></g>`;
export const vista = svg(
  480,
  302,
  `
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2ac4cb"/><stop offset="1" stop-color="#9ef4ce"/></linearGradient>
<linearGradient id="page" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#fffdf0"/><stop offset="1" stop-color="#cbe2fc"/></linearGradient>
<linearGradient id="hill" x1="0" x2="1" y1="0" y2="0"><stop stop-color="#16daa4"/><stop offset="1" stop-color="#078479"/></linearGradient>
</defs>
<circle cx="256" cy="159" r="135" fill="#57efe1" opacity=".11"/><circle cx="256" cy="159" r="120" fill="url(#sky)"/>
<circle cx="315" cy="98" r="37" fill="#ffd266"/><circle cx="315" cy="98" r="44" stroke="#ffe497" stroke-width="2"/>
${cloud(93, 119, 0.85)}${cloud(342, 71, 0.75)}${cloud(184, 76, 0.48)}
<path d="M119 199L205 82 286 183 331 123 407 210Z" fill="#3d779c"/>
<path d="M205 82L234 189 119 199Z" fill="#87bbce"/>
<path d="M174 124L205 82 243 129 218 119 207 132 194 115Z" fill="#fff8de"/>
<path d="M241 204L285 114 359 201" fill="#64a8be"/><path d="M271 143L285 114 311 145 289 137 284 144Z" fill="#f6ffff"/>
<path d="M84 207Q159 140 232 173T423 198L267 244Z" fill="#48dda4"/>
<path d="M80 211Q183 139 268 190T439 193L399 237 249 266Z" fill="url(#hill)"/>
${fir(112, 201, 0.89)}${fir(147, 202, 1.28)}${fir(174, 199, 0.62)}${fir(360, 197, 1.05)}${fir(395, 205, 1.42)}${fir(427, 209, 0.68)}
<path d="M112 209Q167 189 238 201T375 198" stroke="#dfff9f" stroke-width="5" stroke-linecap="round"/>
<path d="M243 171Q322 182 266 188T239 210L296 209Q257 196 299 190T243 171" fill="#b3ffff"/>
<g transform="translate(337 158)"><path d="M0 24L5-20 21-20 26 24" fill="#fcfcf5"/><path d="M4-9H22L23 1H3M2 10H24L25 19H1" fill="#ff7152"/><path d="M2-20V-34H24V-20" fill="#183f67"/><path d="M6-30H20V-22H6" fill="#ffe96c"/><path d="M-4-34L13-46 30-34Z" fill="#ff775e"/><path d="M13-46V-65" stroke="#18436b" stroke-width="2"/><path d="M14-65L38-60 14-55" fill="#ffb448"/></g>
<path d="M61 210Q152 197 250 233Q325 201 445 210L429 235Q352 238 259 279Q249 285 238 278Q136 241 73 236Z" fill="#123056"/>
<path d="M73 198Q165 184 249 224Q329 178 434 196L426 227Q314 232 250 270Q162 231 81 228Z" fill="#8cadde"/>
<path d="M74 210Q162 202 249 250Q331 204 429 210" stroke="#d5ebf7" stroke-width="6"/>
<path d="M62 190Q165 170 249 219L249 250Q161 203 75 215Z" fill="url(#page)"/>
<path d="M249 219Q342 165 440 190L427 212Q332 204 249 250Z" fill="#fff8d6"/>
<path d="M248 221V249" stroke="#87b7dc" stroke-width="4"/>
<path d="M369 204L394 203 387 254 375 241 360 251Z" fill="#ff8552"/>
<path d="M49 167C-11 101 130 18 134 68C139 109 66 73 131 44Q190 17 239 48" stroke="#f3ffff" stroke-dasharray="5 8" stroke-linecap="round" stroke-width="2.5"/>
<g transform="translate(228 39) rotate(-13)"><path d="M0 0L100-5 44 53 34 24Z" fill="#fff"/><path d="M34 24L100-5 46 33 34 49" fill="#90d8e9"/><path d="M34 49L46 33 54 39Z" fill="#249bad"/></g>
${star(76, 122, 1.05)}${star(155, 29, 0.7)}${star(426, 103, 1.2)}${star(455, 159, 0.6)}${star(309, 282, 0.82)}${star(68, 245, 0.6)}
`,
);
const book = (x: number, y: number, c: string) =>
  `<g transform="translate(${x} ${y})"><path d="M4 0H63V18H5Q-4 9 4 0" fill="${c}"/><path d="M11 4H61V14H11Q6 9 11 4" fill="#fffdea"/><path d="M19 9H59" stroke="#b7aed3" stroke-width="1.5"/></g>`;
export const libraryArt = svg(
  108,
  94,
  `<ellipse cx="57" cy="83" rx="40" ry="6" fill="#b9b0e9"/><g transform="rotate(-8 57 51)">${book(18, 58, "#594bbb")}${book(24, 40, "#f47658")}${book(18, 22, "#8070ea")}<path d="M63 47H73V69L68 63 63 69" fill="#ffbf47"/></g><path d="M82 68L89 16" stroke="#ffbb32" stroke-width="9" stroke-linecap="round"/><path d="M78 68L81 82 87 70" fill="#894f49"/>${star(14, 18, 0.94)}`,
);
export const labArt = svg(
  108,
  94,
  `<ellipse cx="55" cy="81" rx="41" ry="6" fill="#88ddc5"/><path d="M32 14H54V38L78 69Q82 82 68 82H17Q6 81 10 69L32 38Z" stroke="#236377" stroke-width="3" fill="#f0ffff"/><path d="M25 54Q34 48 47 55T63 54L75 71Q77 79 68 79H19Q11 78 14 71Z" fill="#00b699"/><path d="M30 14H56" stroke="#286880" stroke-width="7" stroke-linecap="round"/><circle cx="31" cy="67" r="5" fill="#b2ffec"/><circle cx="48" cy="45" r="4" fill="#07c497"/><circle cx="39" cy="32" r="3" fill="#07c497"/><g transform="rotate(15 85 48)"><rect x="74" y="24" width="19" height="56" rx="9" fill="#ffffff" stroke="#365880" stroke-width="3"/><rect x="77" y="46" width="13" height="31" rx="6" fill="#9371ec"/><path d="M74 23H94" stroke="#326280" stroke-width="6" stroke-linecap="round"/></g>${star(19, 34, 0.86)}`,
);
export const gameArt = svg(
  108,
  94,
  `<ellipse cx="55" cy="79" rx="39" ry="6" fill="#efbd79"/><g transform="rotate(-12 54 50)"><path d="M20 36Q25 21 43 29H66Q85 21 90 42L97 69Q94 93 71 68L65 62H42L27 76Q8 86 10 66Z" fill="#354368"/><path d="M19 32Q26 18 43 25H66Q84 17 90 37L97 64Q94 88 71 63L65 57H42L27 71Q8 81 10 61Z" fill="#8172e9"/><path d="M22 41H44M33 30V52" stroke="white" stroke-width="7" stroke-linecap="round"/><circle cx="72" cy="36" r="5" fill="#ffcb48"/><circle cx="82" cy="46" r="5" fill="#ff7864"/><circle cx="58" cy="48" r="5" fill="#1c345d"/></g>${star(18, 15, 1)}${star(94, 15, 0.65)}`,
);
export function gameDrawing(b: Board) {
  let body = "";
  if (b.game === "orbit")
    body = `<rect width="420" height="234" fill="#101d43"/>${repeat(42, (i) => star((i * 61) % 419, (i * 71) % 232, 0.18 + (i % 4) * 0.07))}
 ${repeat(3, (i) => `<circle cx="${90 + i * 120}" cy="86" r="42" stroke="${palette[i]}" stroke-width="6"/>${repeat(i + 1, (j) => `<circle cx="${90 + i * 120 + (j - i / 2) * 13}" cy="86" r="4" fill="white"/>`)}`)}
 <g transform="translate(${b.pick < 0 ? 210 : 90 + b.pick * 120} ${b.won ? 82 : 167})"><path d="M-8 19L0 42 8 19" fill="#ffbc32"/><path d="M-9 0L-24 21 24 21 9 0" fill="#ff624b"/><path d="M0-32Q-18-8-9 22H9Q18-8 0-32" fill="white"/><circle r="7" fill="#29bdea"/></g>`;
  if (b.game === "robot")
    body = `<rect width="420" height="234" fill="#a9dfed"/>${repeat(16, (i) => `<g transform="translate(${135 + (i % 4) * 50} ${42 + Math.floor(i / 4) * 50})"><rect x="-24" y="-24" width="48" height="48" rx="6" fill="${i === b.stage.goal ? "#ffca5f" : "#86d784"}"/>${b.stage.rocks.includes(i) ? '<path d="M-19 9L-11-14 6-18 19 1 11 18H-13Z" fill="#435376"/>' : ""}${i === b.stage.goal ? '<path d="M-9 13V-13L13-6 -8 2" stroke="#9d3225" fill="#ff584d"/>' : ""}${i === b.position ? '<rect x="-16" y="-14" width="32" height="30" rx="9" fill="#24518c"/><circle cx="-6" r="4" fill="white"/><circle cx="6" r="4" fill="white"/>' : ""}</g>`)}`;
  if (b.game === "cubes")
    body = `<rect width="420" height="234" fill="#e7edff"/>${repeat(4, (i) => `<g transform="translate(${64 + i * 83} 202)"><rect width="60" height="10" rx="3" fill="${palette[i]}"/>${repeat(b.blocks[i], (j) => `<rect x="7" y="${-46 * (j + 1)}" width="46" height="44" rx="5" fill="${palette[i]}"/>`)}</g>`)}`;
  return svg(420, 234, body);
}
