const ink = "#152f2d",
  gold = "#ffca51",
  lilac = "#b5a1ff",
  paper = "#fffcf0",
  green = "#68d6ab",
  orange = "#ff855c";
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
const pie = `<g transform="rotate(11)">
<circle cy="6" r="47" fill="${ink}"/><circle r="47" fill="${gold}"/>
<path d="M0 0H-47A47 47 0 0 1 0 -47Z" fill="${green}"/>
<path d="M0 0V47M0 0H47"/>
<path d="M7 -8v-47a47 47 0 0 1 47 47Z" fill="${orange}"/></g>`;
export const cover = svg(
  "0 0 480 290",
  `
<path stroke="#73c2a0" stroke-width="2" stroke-dasharray="6 9" d="M3 192C-7 85 267 5 378 96S401 247 341 213 468 140 468 65"/>
<ellipse cx="233" cy="245" rx="161" ry="17" stroke="none" fill="#083e35"/>
<g transform="translate(33,14) rotate(-8 200 160)">
<path fill="${green}" d="M37 74l18-2q89-8 144 35 73-42 144-13l21 145q-81-25-149 1-19 10-33-1-62-34-167-22Z"/>
<path fill="#cbdcd1" d="M48 64q105-8 150 35 62-44 139-19l13 143q-79-22-150 10-69-37-173-27Z"/>
<path fill="${paper}" d="M57 49q92 0 141 50 64-47 130-36l13 146q-77-17-141 24-59-45-164-39Z"/>
<path d="M198 99l2 134" stroke="#718883"/>
<path d="M223 122q34-21 80-21M223 140q30-21 72-21M223 158q25-16 44-17" stroke="#a1b9b4" stroke-width="5"/>
<g transform="translate(119 130) scale(.89)">${pie}</g>
<g transform="translate(258 173) rotate(-50)">
<path d="M0 0l32-14h148a14 14 0 0 1 0 28H32Z" fill="${gold}"/>
<path d="M0 0l32-14v28Z" fill="#ffdfb2"/><path d="M0 0l11-5v10Z" fill="${ink}"/>
<path d="M32 4h119v10H32" fill="#f69b2e"/>
<path d="M162-14h18a14 14 0 0 1 0 28h-18Z" fill="${orange}"/><path d="M148-14h14v28h-14Z" fill="#d8e4e1"/></g></g>
<g transform="translate(231 52) rotate(14)"><rect x="-42" y="-32" width="84" height="64" rx="16" fill="${lilac}"/><path d="M-23-13l9-6v21m-10 0h19M-10 18L10-19M9 3c0-12 21-11 17 1-2 5-15 8-16 15h19" stroke-width="4.5"/></g>
${spark(55, 48, 1.25, gold)}${spark(111, 31, 0.6, paper)}${spark(443, 212, 1.3, green)}${spark(421, 248, 0.55, paper)}
<circle cx="349" cy="41" r="7" fill="${orange}"/><circle cx="26" cy="228" r="6" fill="${lilac}"/>`,
);
export const art = [
  pie,
  `<g transform="rotate(-12)"><rect x="-51" y="-38" width="102" height="31" rx="6" fill="${paper}"/><path d="M0-38v31h-45q-6 0-6-6v-19q0-6 6-6Z" fill="${lilac}"/><rect y="7" x="-51" rx="6" width="102" height="31" fill="${paper}"/><path d="M0 7v31h-45q-6 0-6-6V13q0-6 6-6Z" fill="${green}"/><path d="M-25 7v31M25 7v31"/></g>`,
  `<path d="M-51 40h107"/><rect x="-45" y="6" width="24" height="34" rx="4" fill="${green}"/><rect x="-12" y="-17" width="24" height="57" rx="4" fill="${gold}"/><rect x="21" y="-44" width="24" height="84" rx="4" fill="${orange}"/>`,
].map((body) => svg("-76 -68 152 136", body));
