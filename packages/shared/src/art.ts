const ink = "#152f2d",
  gold = "#ffca51",
  paper = "#fffcf0";

function svg(box: string, body: string) {
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' +
    box +
    '" fill="none" stroke="' +
    ink +
    '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">' +
    body +
    "</svg>"
  );
}
export const mark = svg(
  "0 0 48 48",
  '<path d="M4 9q10-2 20 6v26Q15 34 4 35Z" fill="#097357" stroke="none"/><path d="M27 15Q35 8 45 9v26q-10-1-18 6Z" fill="#31ac85" stroke="none"/><path fill="#ffb940" stroke="none" d="M24 0q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9"/>',
);
function spark(x: number, y: number, s: number, color: string) {
  return `<path transform="translate(${x} ${y}) scale(${s})" fill="${color}" stroke="none" d="M0 -16Q2 -2 14 0 2 2 0 16 -2 2 -14 0 -2 -2 0 -16"/>`;
}
const gradient = (name: string, a: string, b: string) =>
  `<linearGradient id="${name}" x1="10%" y1="0%" x2="85%" y2="100%"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const defs = `<defs>${gradient("sea", "#71f6dc", "#079f9b")}${gradient("honey", "#ffe98b", "#ffad2c")}${gradient("grape", "#cebfff", "#8061ec")}${gradient("sunset", "#ffad8d", "#ff6451")}${gradient("ice", "#ffffff", "#c9e5f3")}</defs>`;
export const cover = svg(
  "0 0 520 320",
  `${defs}
<g stroke="none">
<circle cx="274" cy="168" r="149" fill="#60edd9" opacity=".06"/>
<circle cx="274" cy="168" r="124" fill="#60edd9" opacity=".08"/>
<g transform="translate(273 174) rotate(-19)">
<ellipse rx="223" ry="61" stroke="#81e9d3" stroke-width="1.6" opacity=".52"/>
<circle r="102" fill="url(#sea)"/>
<path d="M-94-39Q-8 6 98-29A102 102 0 0 1 93 42Q-20 65-100 18A102 102 0 0 1-94-39" fill="#0dbcb3"/>
<path d="M-78 66Q-18 103 76 67A102 102 0 0 1-78 66" fill="#057e87"/>
<path d="M-77-49Q-59-83-12-91" stroke="#d2fff2" stroke-width="7"/>
<path d="M-188 1C-190 65 186 65 188 1C224 86-235 86-188 1" fill="url(#honey)"/>
<path d="M-183-9Q-161-25-100-35M181-11Q155-27 98-35" stroke="#ffe5a3" stroke-width="6"/>
<path d="M-204 24C-153 83 155 86 209 20" stroke="#b3fff4" opacity=".65" stroke-width="2"/>
<circle cx="-189" cy="33" r="8" fill="#fff1aa"/>
<circle cx="207" cy="23" r="5" fill="#defcf4"/>
</g>
<g transform="translate(205 150) rotate(9) scale(.74)">
<rect x="-50" y="-42" width="100" height="81" rx="21" fill="#087e83" opacity=".4"/>
<rect x="-50" y="-51" width="100" height="81" rx="21" fill="url(#ice)"/>
<path d="M-31-21l10-7v25m-7 0h14M-11 12L12-32M15-9c0-15 23-13 19 0-2 6-17 10-18 18h20" stroke="#155465" stroke-width="6"/></g>
<path d="M102 230Q312 325 397 114" stroke="#c9f9ee" stroke-width="2" stroke-dasharray="5 9" opacity=".8"/>
<g transform="translate(397 100) rotate(39)">
<path d="M-13 48Q-22 69 0 106Q22 67 13 48Z" fill="url(#sunset)"/>
<path d="M-8 48L0 85L9 48Z" fill="#ffe880"/>
<path d="M-22 4Q-58 15-53 67L-10 36M22 4Q58 15 53 67L10 36" fill="url(#sunset)"/>
<path d="M-20 27L-18 53H18L21 27Z" fill="#4685a0"/>
<path d="M-22 40Q-48-25 0-84Q48-25 22 40Z" fill="url(#ice)"/>
<path d="M0-84Q48-25 22 40H5Q23-34 0-84" fill="#97c8da" opacity=".52"/>
<path d="M-21-48Q-14-68 0-84Q14-68 21-48Q0-39-21-48" fill="url(#sunset)"/>
<circle cy="-10" r="19" fill="#6d9db3"/><circle cy="-11" r="17" fill="white"/>
<circle cy="-11" r="13" fill="#13475f"/><path d="M-7-13Q-6-19 0-19" stroke="#91fff5" stroke-width="3"/>
<path d="M-4 37Q0-10 5 37L3 60H-3Z" fill="#ff8357"/>
</g>
<g transform="translate(96 74) rotate(15)">
<circle r="28" fill="url(#grape)"/><path d="M-25-4Q0-15 26-5M-25 9Q-1 1 26 9" stroke="#dfccff" stroke-width="5" opacity=".63"/>
</g>
<circle cx="419" cy="252" r="17" fill="url(#honey)"/><circle cx="56" cy="192" r="8" fill="url(#sunset)"/>
${spark(173, 43, 0.83, gold)}${spark(120, 235, 0.76, paper)}${spark(472, 151, 0.86, gold)}${spark(320, 282, 0.64, paper)}${spark(33, 124, 0.53, paper)}${spark(334, 45, 0.46, paper)}
${[
  [62, 36],
  [221, 26],
  [494, 91],
  [82, 142],
  [154, 277],
  [450, 199],
  [285, 64],
  [255, 277],
  [472, 269],
  [145, 113],
]
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#b9f3ed"/>`)
  .join("")}
</g>`,
);
const sectors = [
  ["M-3-3H-54A51 51 0 0 1-3-54Z", "sea", "#11847a"],
  ["M-3 3V54A51 51 0 0 1-54 3Z", "honey", "#e88e26"],
  ["M3 3H54A51 51 0 0 1 3 54Z", "honey", "#e88e26"],
  ["M10-11V-62A51 51 0 0 1 61-11Z", "sunset", "#da4d40"],
];
const pie = `<g transform="rotate(12) scale(1 .84)">${sectors.map(([d, fill, side]) => `<path d="${d}" fill="${side}" transform="translate(0 10)"/><path d="${d}" fill="url(#${fill})"/>`).join("")}</g>`;
function bar(n: number, y: number, fill: string, side: string) {
  const w = 120 / n;
  return Array.from({ length: n }, (_, i) => {
    const x = i * w - 60;
    return `<rect x="${x}" y="${y + 6}" rx="5" width="${w - 3}" height="29" fill="${i < n / 2 ? side : "#b4aad7"}"/><rect x="${x}" y="${y}" rx="5" width="${w - 3}" height="29" fill="url(#${i < n / 2 ? fill : "ice"})"/>`;
  }).join("");
}
const levels = [
  ["sea", "#078878"],
  ["honey", "#e18c22"],
  ["sunset", "#ce5344"],
]
  .map(([fill, side], i) => {
    const h = 35 + 25 * i;
    return `<g transform="translate(${i * 37 - 56} ${44 - h})"><rect width="24" height="${h}" fill="url(#${fill})" rx="3"/><path d="M24 2l10-7v${h - 2}l-10 7Z" fill="${side}"/><path d="M0 1l10-7h24l-10 7Z" fill="url(#${fill})"/></g>`;
  })
  .join("");
export const art = [
  pie,
  `<g transform="rotate(-12)">${bar(2, -40, "grape", "#624bb5")}${bar(4, 2, "sea", "#158f86")}</g>`,
  levels,
].map((body) =>
  svg(
    "-78 -70 156 140",
    defs +
      `<g stroke="none"><ellipse cy="54" rx="53" ry="7" fill="#30304f" opacity=".08"/>${body}</g>`,
  ),
);
