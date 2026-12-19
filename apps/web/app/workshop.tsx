import { covers } from "./covers";
import { useTurntable } from "./graphics";
import { useRef, lazy, Suspense, useEffect, useState } from "react";
import {
  ArrowRight,
  FlaskConical,
  Plus,
  RefreshCcw,
  Undo2,
  BookOpen,
  Lightbulb,
  Scale,
  Thermometer,
  Timer,
  Beaker,
} from "lucide-react";
import { materials, materialIds, fmt, unit } from "@esitai/shared/src/workshop";
import { benchDrawing, vial } from "@esitai/shared/src/workshop-art";
import {
  useWorkshop,
  useMixFrame,
  type Action,
  type WorkshopState,
} from "@esitai/shared/src/use-workshop";
import { LabBoundary } from "@esitai/shared/src/lab-boundary";
import type { LabProps, Lab } from "@esitai/shared/src/use-lab";
import "./workshop.css";
const Canvas = lazy(() => import("./lab-canvas"));
const svg = (art: string) => "data:image/svg+xml," + encodeURIComponent(art);
export function WorkshopCard({ open }: { open: () => void }) {
  return (
    <button className="mixEntry" onClick={open}>
      <img alt="" src={covers.bench} />
      <span>
        <strong>Karışım atölyesi</strong>
        <span>{materialIds.length} malzeme · 2D ve 3D · Serbest deney</span>
      </span>
      <ArrowRight />
    </button>
  );
}
function button(a: Action) {
  const Icon = (
    {
      add: Plus,
      stir: FlaskConical,
      retry: RefreshCcw,
      undo: Undo2,
      save: BookOpen,
      answer: Lightbulb,
    } as Record<string, typeof Plus>
  )[a.id];
  return (
    <button
      key={a.id}
      data-tool={a.id}
      aria-pressed={a.active}
      disabled={a.disabled}
      onClick={a.press}
    >
      {Icon && <Icon />}
      {a.label}
    </button>
  );
}
function Stage({
  w,
  reader,
}: {
  w: WorkshopState;
  reader: LabProps["reader"];
}) {
  const [reduce, set] = useState(true);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => set(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);
  const frame = useMixFrame(w.pulse, reduce || reader.lite);
  const scene = { mix: w.mix, result: w.result, angle: w.m.angle, frame };
  const draw = <img alt="" src={svg(benchDrawing(scene))} />;
  return (
    <div
      className="mixStage"
      {...useTurntable(w.m)}
      role="img"
      aria-label={w.description}
    >
      {w.m.view3d ? (
        <LabBoundary
          onFailure={() => w.m.toggle3d(false)}
          fallback={
            <>
              {draw}
              <span>3D açılamadı. 2D çizim gösteriliyor.</span>
            </>
          }
        >
          <Suspense fallback={draw}>
            <Canvas {...scene} />
          </Suspense>
        </LabBoundary>
      ) : (
        draw
      )}
    </div>
  );
}
export function Workshop({ m, props }: { m: Lab; props: LabProps }) {
  const shelf = useRef<HTMLElement>(null);
  const w = useWorkshop(m, props);
  const unavailable = !props.reader.lite && !m.graphics,
    modes = w.modes;
  const [undo, retry, answer, save] = w.menu;
  return (
    <div className="mixDesk">
      <section className="mixPanel">
        <div className="mixBar">
          <h2>{w.mission.title}</h2>
          <div className="mixButtons">{modes.map(button)}</div>
        </div>
        <p>{w.mission.goal}</p>
        {props.reader.lite && <p>3D için Hafif görünümü kapat.</p>}
        {unavailable && (
          <p role="status">
            Bu tarayıcıda 3D açılamadı. 2D ile devam edebilirsin.
          </p>
        )}
        <Stage w={w} reader={props.reader} />
        {props.reader.descriptions && <p>{w.description}</p>}
        {m.view3d && <div className="mixButtons">{w.rotate.map(button)}</div>}
        <div className="mixStats">
          {w.data.map(([name, value], i) => {
            const Icon = [Scale, Beaker, Thermometer, Timer][i];
            return (
              <div key={name}>
                <Icon />
                <span>{name}</span>
                <strong>{value}</strong>
              </div>
            );
          })}
        </div>
        <div className="mixButtons">
          <button
            className="mixJump"
            onClick={() => {
              w.tabs[0].press();
              shelf.current?.focus();
              shelf.current?.scrollIntoView({ block: "start" });
            }}
          >
            Raftan seç
          </button>
          {button(w.stir)}
          {button(undo)}
          {button(retry)}
        </div>
        <div className="mixResult" role="status">
          <strong>
            {w.result.solved ? "Görev tamamlandı! " : ""}
            {w.status}
          </strong>
          {w.notice && <p>{w.notice}</p>}
          {w.mix.mixed &&
            w.mix.mission !== 0 &&
            w.result.findings.map((text) => <p key={text}>{text}</p>)}
        </div>
        <div className="mixButtons">
          {button(answer)}
          {button(save)}
        </div>
        {w.answer && (
          <div className="mixKey" role="status">
            <strong>Nasıl olur?</strong>
            <p>{w.explanation}</p>
          </div>
        )}
      </section>
      <section
        ref={shelf}
        tabIndex={-1}
        aria-label="Deney tezgâhı"
        className="mixPanel"
      >
        <div className="mixTabs">{w.tabs.map(button)}</div>
        {w.tab === 0 ? (
          <>
            <div className="mixShelves">{w.groups.map(button)}</div>
            <div className="mixVials">
              {w.choices.map((id) => (
                <button
                  key={id}
                  aria-pressed={id === w.id}
                  onClick={() => w.select(id)}
                >
                  <img width="52" height="53" alt="" src={svg(vial(id))} />
                  {materials[id].name}
                </button>
              ))}
            </div>
            <div className="mixBar">
              <h2>{w.dispenser}</h2>
              <strong>
                {fmt(w.dose)} {unit(w.id)}
              </strong>
            </div>
            <div className="mixButtons">{w.amounts.map(button)}</div>
            {button(w.pour)}
            <p role="status">
              {w.notice ||
                (w.empty ? "Malzeme ve miktar seçip kaba ekle." : w.status)}
            </p>
            {button({
              ...w.stir,
              id: "stir-bottom",
              label: "Karıştır ve göster",
            })}
          </>
        ) : w.tab === 1 ? (
          <>
            <h2>Ölç ve ayır</h2>
            <p>
              Boş kap 82,40 g. Terazinin duyarlılığı 0,01 g. Mezür yalnızca
              eklenen sıvı hacmini gösterir.
            </p>
            <div className="mixButtons">{w.tools.map(button)}</div>
            <h2>Su banyosu</h2>
            <div className="mixButtons">{w.heat.map(button)}</div>
            <p role="status">
              {w.notice ||
                "Sanal süre ve sıcaklık araçlarını kullanarak gözlem yap."}
            </p>
          </>
        ) : w.tab === 2 ? (
          <>
            <h2>Kabın içindekiler</h2>
            <p>
              {w.empty
                ? "Henüz malzeme eklemedin."
                : "Bir malzemenin tamamını çıkarmak için adına dokun."}
            </p>
            {w.contents.map(button)}
          </>
        ) : (
          <>
            <h2>Bir görev seç</h2>
            <p>
              Her görev temiz bir kapla başlar. Önceki karışımını saklamak için
              deftere ekle.
            </p>
            {w.goals.map(button)}
          </>
        )}
        <small>
          Bu bir simülasyondur. Ölçümler ve renkler temsilidir. Karışımları
          gerçek malzemelerle deneme.
        </small>
      </section>
    </div>
  );
}
