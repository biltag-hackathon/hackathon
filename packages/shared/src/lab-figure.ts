import { useEffect, useState } from "react";
import { type Run, measure, values } from "./lab";

export type SceneProps = { run: Run; angle: number; frame: number };
export function useFrameTime(r: Run, pulse: number, reduce: boolean) {
  const [frame, set] = useState(0);
  const duration = r.id === "fall" ? measure(r.id, r.setting) * 1000 : 1200;
  useEffect(() => {
    set(0);
    if (!pulse || reduce) return;
    let id = 0;
    const start = Date.now();
    function tick() {
      const f = Math.min(1, (Date.now() - start) / duration);
      set(f);
      if (f < 1) id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [pulse, duration, reduce]);
  return frame;
}
const ink = "#173d3f";
const times = (n: number, fn: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => fn(i)).join("");
function sun(x: number, y: number, size: number) {
  return `<g transform="translate(${x},${y}) scale(${size})" stroke="#ac681b" stroke-width="3"><circle r="24" fill="#ffca47"/>${times(12, (i) => `<path d="M0 -31v-8" transform="rotate(${i * 30})"/>`)}</g>`;
}
export function diagram(run: Run, frame = 0) {
  const { id, setting, closed } = run;
  const [x, y] = values(id, setting);
  const value = measure(id, setting, closed);
  let art = "";
  if (id === "fall") {
    const earth = setting[1] === 0,
      top = 205 - (158 * x) / 20,
      ball = top + (205 - top) * frame ** 2;
    art = `<path d="M0 203Q64 157 126 194T258 185T440 181V260H0Z" fill="${earth ? "#a5dfc0" : "#b5beda"}" stroke="none"/>
 <path d="M0 224H440" stroke-width="4"/>
 <ellipse cx="207" cy="226" rx="${10 + 12 * frame}" ry="4" fill="#567f88" opacity=".35" stroke="none"/>
 <path d="M100 205V47M88 205H113M88 47H113"/>${times(19, (i) => `<path d="M100 ${197.1 - i * 7.9}h${(i + 1) % 5 ? 6 : 14}" stroke-width="2"/>`)}
 <path d="M100 ${top}H207V205" stroke-dasharray="5 7" stroke-width="2" fill="none"/>
 <circle cx="207" cy="${ball}" r="19" fill="#ff8654"/><circle cx="200" cy="${ball - 6}" r="5" stroke="none" fill="#fff8c3"/>
 <g transform="translate(325 140)"><rect x="-9" y="-56" width="18" height="16" rx="4" fill="#ffbf45"/><circle r="43" fill="#fffefa"/><circle r="33" fill="#cde9fd" stroke-width="2"/>
 ${times(12, (i) => `<path d="M0 -32v5" transform="rotate(${i * 30})" stroke-width="2"/>`)}
 <path d="M0 0V-23" transform="rotate(${(360 * frame * value) / 6})" stroke="#cb5029" stroke-width="4"/><circle r="4" fill="${ink}"/></g>
 ${earth ? sun(337, 46, 0.74) : '<circle cx="335" cy="45" r="27" fill="#f8f5d5"/><circle cx="323" cy="36" r="6" fill="#d3cfa5" stroke="none"/><circle cx="341" cy="55" r="9" fill="#d3cfa5" stroke="none"/>'}`;
  } else if (id === "solution") {
    const top = 214 - x * 150;
    art = `<ellipse cx="220" cy="224" rx="125" ry="11" stroke="none" fill="#d7c6e9"/>
 <path d="M127 44H309V203Q309 222 290 222H147Q128 222 128 203Z" fill="#fcfaff"/>
 <path d="M134 ${top} Q177 ${top - 6} 220 ${top}T303 ${top}V202Q303 216 287 216H150Q134 216 134 202Z" fill="#6936ba" fill-opacity="${0.19 + (0.75 * value) / 16}" stroke="none"/>
 ${times(y * 7, (i) => `<circle cx="${148 + ((i * 61 + Math.sin(i + frame * 6) * 6) % 136)}" cy="${top + 9 + ((i * 17) % (195 - top))}" r="3" fill="#50208d" stroke="none"/>`)}
 <path d="M126 44Q110 44 110 31H315Q323 31 323 38T309 45" fill="white"/>
 ${times(9, (i) => `<path d="M307 ${64 + 15 * i}h${i % 2 ? -12 : -25}" stroke-width="2"/>`)}
 <path d="M146 64V179" stroke="white" stroke-width="6" opacity=".7"/>
 <g transform="translate(65 120) rotate(-20)"><rect x="-23" y="-36" width="46" height="83" rx="12" fill="#ab83de"/><rect x="-15" y="-54" width="30" height="20" rx="4" fill="#55437c"/><path d="M0 -13Q-22 10 0 16Q22 10 0 -13Z" fill="white"/></g>
 ${times(3, (i) => `<path d="M0 -16Q-21 12 0 15Q21 12 0 -16Z" fill="#76c7ed" transform="translate(${360 + (i % 2) * 23} ${62 + 53 * i})"/>`)}`;
  } else if (id === "leaf") {
    art = `<ellipse cx="215" cy="225" rx="104" ry="11" fill="#acd9bc" stroke="none"/>
 ${x ? sun(338, 56, 0.55 + x / 160) : '<path d="M333 24a30 30 0 1 0 28 46Q319 68 333 24Z" fill="#f8f8d5"/>'}
 <path d="M214 183V64" stroke="#15513b" stroke-width="7"/>
 ${times(y, (i) => `<g transform="translate(214 ${146 - i * 38}) scale(${i % 2 ? 1 : -1} 1)"><path d="M0 0Q24 -74 107 -54Q94 12 0 0Z" fill="${i === 1 ? "#3fa875" : "#73cf85"}"/><path d="M0 0L90 -47M32 -16l10 -24M60 -31l20 6" fill="none" stroke-width="2"/></g>`)}
 <path d="M155 171H274L259 224H170Z" fill="#e98955"/><rect x="146" y="155" width="137" height="23" rx="7" fill="#ffb06f"/>
 ${times(Math.round(value / 2), (i) => `<circle cx="${69 + (i % 2) * 16}" cy="${196 - i * 13 - frame * 14}" r="${4 + (i % 3)}" fill="#fff" stroke="#208762" stroke-width="2"/>`)}`;
  } else {
    const on = closed && value > 0;
    art = `<path d="M120 59H60V193H178M259 193H365V59H303M230 59H185" fill="none" stroke-width="9"/>
 <path d="M120 59H60V193H178M259 193H365V59H303M230 59H185" fill="none" stroke="${on ? "#df7b32" : "#85969b"}" stroke-width="4"/>
 <rect x="177" y="169" width="88" height="48" rx="8" fill="#266b60"/><rect x="237" y="169" width="28" height="48" rx="5" fill="#ffb853"/>
 <path d="M190 194h14M244 194h13M250 187v14" stroke="white" stroke-width="4"/>
 <rect x="224" y="42" width="83" height="34" rx="10" fill="#f6d396"/>
 ${times(3, (i) => `<path d="M${241 + 19 * i} 44v30" stroke="${["#c34f21", "#854aa4", "#205e57"][i]}" stroke-width="7"/>`)}
 <path d="M119 59L185 ${on ? 59 : 19}" stroke-width="8"/><circle cx="119" cy="59" r="7" fill="white"/><circle cx="185" cy="59" r="7" fill="white"/>
 <circle cx="365" cy="125" r="${34 + value * 29}" fill="#ffbc21" opacity="${on ? 0.42 : 0}" stroke="none"/>
 <circle cx="365" cy="125" r="29" fill="${on ? "#ffe070" : "white"}"/><path d="M346 106l38 38M384 106l-38 38"/>
 ${on ? times(5, (i) => `<circle cx="${60 + ((i * 24 + frame * 120) % 115)}" cy="193" r="5" fill="#fff" stroke-width="2"/>`) : ""}`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="250" viewBox="0 0 440 250" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${art}</svg>`;
}
