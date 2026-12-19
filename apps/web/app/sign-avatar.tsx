"use client";
import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import type { AvatarStep } from "@esitai/shared/src/sign-avatar";
import type { SignId } from "@esitai/shared/src/sign-language";

/*
 * Animasyonlu işaret dili anlatıcısı (prototip).
 * Her kol omuzdan ve dirsekten döner; 0° kol aşağı sarkar. Karakterin sağ kolu
 * ekranda solda durur (izleyiciye bakıyor). Bir işaret iki duruş arasında
 * gidip gelerek hareketi gösterir.
 */
type Hand = "open" | "flat" | "point" | "fist" | "thumb";
type Arm = { s: number; e: number; h: Hand };
type Pose = { r: Arm; l: Arm };

const rest: Pose = {
  r: { s: 8, e: 4, h: "flat" },
  l: { s: 8, e: 4, h: "flat" },
};

// Açılar: + kol dışa doğru açılır, − göğsün önüne gelir. [ilk duruş, ikinci duruş]
const front = (s: number, e: number, h: Hand): Arm => ({ s, e, h });
const signs: Record<SignId, [Pose, Pose]> = {
  merhaba: [
    { r: front(150, 20, "open"), l: rest.l },
    { r: front(128, 42, "open"), l: rest.l },
  ],
  kesir: [
    { r: front(-28, -70, "flat"), l: front(-8, -85, "flat") },
    { r: front(-34, -62, "flat"), l: front(-2, -92, "flat") },
  ],
  pay: [
    { r: front(-18, -118, "point"), l: rest.l },
    { r: front(-26, -114, "point"), l: rest.l },
  ],
  payda: [
    { r: front(-22, -22, "point"), l: rest.l },
    { r: front(-34, -8, "point"), l: rest.l },
  ],
  esit: [
    { r: front(-20, -72, "flat"), l: front(-20, -72, "flat") },
    { r: front(-8, -84, "flat"), l: front(-8, -84, "flat") },
  ],
  buyuk: [
    { r: front(30, 40, "open"), l: front(30, 40, "open") },
    { r: front(78, 18, "open"), l: front(78, 18, "open") },
  ],
  kucuk: [
    { r: front(-14, -88, "flat"), l: front(-14, -88, "flat") },
    { r: front(-24, -100, "flat"), l: front(-24, -100, "flat") },
  ],
  dogru: [
    { r: front(-18, -112, "thumb"), l: rest.l },
    { r: front(-26, -110, "thumb"), l: rest.l },
  ],
  tekrar: [
    { r: front(-12, -118, "point"), l: rest.l },
    { r: front(18, -122, "point"), l: rest.l },
  ],
  devam: [
    { r: front(-22, -80, "flat"), l: rest.l },
    { r: front(42, -42, "flat"), l: rest.l },
  ],
  yardim: [
    { r: front(-26, -98, "fist"), l: front(-20, -76, "flat") },
    { r: front(-16, -108, "fist"), l: front(-20, -76, "flat") },
  ],
  secenekA: [
    { r: front(-16, -120, "point"), l: rest.l },
    { r: front(-22, -116, "point"), l: rest.l },
  ],
  secenekB: [
    { r: front(-16, -120, "open"), l: rest.l },
    { r: front(-22, -116, "open"), l: rest.l },
  ],
  secenekC: [
    { r: front(-16, -120, "fist"), l: rest.l },
    { r: front(-22, -116, "fist"), l: rest.l },
  ],
};

// Parmak alfabesi: el omuz önünde, her harfte hafifçe yer değiştirir.
const spellPose = (i: number): Pose => ({
  r: front(-12 - (i % 2) * 6, -122 + (i % 2) * 6, "open"),
  l: rest.l,
});

function HandShape({ h }: { h: Hand }) {
  const skin = "#f4c99b";
  const line = "#162141";
  switch (h) {
    case "point":
      return (
        <g>
          <rect x="-8" y="-4" width="16" height="16" rx="7" fill={skin} stroke={line} strokeWidth="2.5" />
          <rect x="-3" y="10" width="6" height="20" rx="3" fill={skin} stroke={line} strokeWidth="2.5" />
        </g>
      );
    case "fist":
      return <circle cx="0" cy="6" r="10" fill={skin} stroke={line} strokeWidth="2.5" />;
    case "thumb":
      return (
        <g>
          <circle cx="0" cy="6" r="10" fill={skin} stroke={line} strokeWidth="2.5" />
          <rect x="6" y="-14" width="6" height="16" rx="3" fill={skin} stroke={line} strokeWidth="2.5" transform="rotate(180 9 2)" />
        </g>
      );
    case "flat":
      return <rect x="-7" y="-2" width="14" height="28" rx="7" fill={skin} stroke={line} strokeWidth="2.5" />;
    default:
      return (
        <g fill={skin} stroke={line} strokeWidth="2.2">
          {[-9, -3, 3, 9].map((x) => (
            <rect key={x} x={x - 2.5} y="8" width="5" height="18" rx="2.5" />
          ))}
          <rect x="-15" y="0" width="5" height="14" rx="2.5" transform="rotate(-35 -12 4)" />
          <rect x="-11" y="-4" width="22" height="16" rx="8" />
        </g>
      );
  }
}

function ArmView({ x, arm, side }: { x: number; arm: Arm; side: 1 | -1 }) {
  const turn = (deg: number, ox: number, oy: number) => ({
    transform: `rotate(${deg * side}deg)`,
    transformOrigin: `${ox}px ${oy}px`,
    transformBox: "view-box" as const,
    transition: "transform 0.45s ease-in-out",
  });
  return (
    <g style={turn(arm.s, x, 150)}>
      <rect x={x - 9} y="146" width="18" height="56" rx="9" fill="#ffb347" stroke="#162141" strokeWidth="2.5" />
      <g style={turn(arm.e, x, 198)}>
        <rect x={x - 8} y="194" width="16" height="50" rx="8" fill="#ffc36b" stroke="#162141" strokeWidth="2.5" />
        <g transform={`translate(${x} 240) scale(1.35)`}>
          <HandShape h={arm.h} />
        </g>
      </g>
    </g>
  );
}

export function SignAvatar({ steps }: { steps: AvatarStep[] }) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    setIndex(0);
    setPhase(0);
    setPlaying(true);
  }, [steps]);

  const step = steps[index];
  useEffect(() => {
    if (!playing || !step) return;
    const total = (step.kind === "sign" ? 1600 : 900) / speed;
    const half = setTimeout(() => setPhase(1), total / 2);
    const next = setTimeout(() => {
      setPhase(0);
      if (index + 1 < steps.length) setIndex(index + 1);
      else setPlaying(false);
    }, total);
    return () => {
      clearTimeout(half);
      clearTimeout(next);
    };
  }, [playing, index, step, steps.length, speed]);

  const pose: Pose = !step
    ? rest
    : step.kind === "sign"
      ? signs[step.cue.id][phase]
      : spellPose(step.index);

  return (
    <div className="signAvatar">
      <div className="avatarStage">
        <svg viewBox="0 0 240 300" aria-hidden="true">
          <ellipse cx="120" cy="292" rx="80" ry="7" fill="#162141" opacity="0.08" />
          <rect x="84" y="138" width="72" height="120" rx="30" fill="#0b8a7a" stroke="#162141" strokeWidth="2.5" />
          <rect x="108" y="118" width="24" height="24" rx="8" fill="#f4c99b" />
          <circle cx="120" cy="88" r="38" fill="#f4c99b" stroke="#162141" strokeWidth="2.5" />
          <path d="M82 84c2-26 20-38 40-38 22 0 38 14 38 36-10-8-22-14-38-14-16 0-30 6-40 16z" fill="#3b2a20" />
          <circle cx="106" cy="92" r="4" fill="#162141" />
          <circle cx="134" cy="92" r="4" fill="#162141" />
          <path
            d={step?.kind === "sign" && step.cue.id === "dogru" ? "M106 106q14 12 28 0" : "M108 108q12 7 24 0"}
            stroke="#162141"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <ArmView x={88} arm={pose.r} side={1} />
          <ArmView x={152} arm={pose.l} side={-1} />
          {step?.kind === "spell" && (
            <g>
              <rect x="12" y="20" width="58" height="58" rx="16" fill="#ffcb5a" stroke="#162141" strokeWidth="2.5" />
              <text x="41" y="62" textAnchor="middle" fontSize="34" fontWeight="800" fill="#162141">
                {step.letter}
              </text>
            </g>
          )}
        </svg>
      </div>
      <div className="avatarCaption">
        {step ? (
          <>
            <strong>
              {step.kind === "spell"
                ? [...step.word.toLocaleUpperCase("tr")].map((l, i) => (
                    <span key={i} className={i === step.index ? "now" : undefined}>
                      {l}
                    </span>
                  ))
                : step.word}
            </strong>
            <small>
              {step.kind === "sign"
                ? "İşaret · " + step.cue.label + " — " + step.cue.motion
                : "Parmak alfabesi · " + (step.index + 1) + " / " + step.total}
            </small>
          </>
        ) : (
          <small>Anlatılacak bir kelime yok.</small>
        )}
      </div>
      <div className="avatarControls">
        <button onClick={() => setPlaying(!playing)} aria-label={playing ? "Durdur" : "Oynat"}>
          {playing ? <Pause /> : <Play />}
        </button>
        <button
          onClick={() => {
            setIndex(0);
            setPhase(0);
            setPlaying(true);
          }}
          aria-label="Baştan oynat"
        >
          <RotateCcw />
        </button>
        <div role="group" aria-label="Hız">
          {(
            [
              [0.6, "Yavaş"],
              [1, "Normal"],
              [1.5, "Hızlı"],
            ] as const
          ).map(([v, label]) => (
            <button key={v} aria-pressed={speed === v} onClick={() => setSpeed(v)}>
              {label}
            </button>
          ))}
        </div>
        <span className="avatarCount">
          {steps.length ? index + 1 + " / " + steps.length : ""}
        </span>
      </div>
    </div>
  );
}
