import { useEffect, useState } from "react";
import type { Lab, LabProps } from "./use-lab";
import {
  add,
  contentsText,
  doses,
  effectNames,
  emptyMass,
  fmt,
  fresh,
  grams,
  type Id,
  materialIds,
  materials,
  type Mix,
  missions,
  observe,
  separate,
  shelves,
  unit,
} from "./workshop";

export type Action = {
  id: string;
  label: string;
  press: () => void;
  active?: boolean;
  disabled?: boolean;
};
export function useWorkshop(m: Lab, props: LabProps) {
  const mix = m.journal.bench,
    result = observe(mix, props.grade);
  const [tab, setTab] = useState(0),
    [shelf, setShelf] = useState(0),
    [id, pick] = useState<Id>("water");
  const [dose, setDose] = useState(20);
  const [answer, reveal] = useState(false),
    [notice, say] = useState(""),
    [pulse, play] = useState(0);
  const [undo, remember] = useState<Mix[]>([]);
  const empty = !result.ids.length,
    choices = materialIds.filter((k) => materials[k].shelf === shelf);
  const mission = missions[mix.mission];
  function update(next: Mix, text = "", animate = false, reset = false) {
    remember((prev) => (reset ? [] : [...prev, mix].slice(-48)));
    m.setBench(next);
    say(text);
    reveal(false);
    if (animate) {
      play((v) => v + 1);
      props.top();
    } else play(0);
  }
  function select(k: Id) {
    if (unit(k) !== unit(id)) setDose(unit(k) === "g" ? 1 : 20);
    pick(k);
    say("");
  }
  function pour() {
    const next = add(mix, id, dose);
    if (!next)
      return say(
        "Kap doluyor. Daha küçük bir miktar seç veya kaptan bir malzeme çıkar.",
      );
    update(
      next,
      materials[id].name + " eklendi · " + fmt(dose) + " " + unit(id),
    );
  }
  function remove(k: Id) {
    const contents = { ...mix.contents };
    delete contents[k];
    update(
      { ...mix, contents, mixed: false, magnet: false, seconds: 0 },
      materials[k].name + " çıkarıldı.",
    );
  }
  function filter(magnet: boolean) {
    const next = separate(mix, magnet);
    if (!next)
      return say(
        magnet
          ? "Mıknatısın çekebileceği demir yok."
          : "Süzgeçte kalacak iri tane yok.",
      );
    update(
      next,
      (magnet ? "Mıknatıs" : "Süzgeç") +
        " ile ayrılanlar · " +
        result.ids
          .filter((k) => !next.contents[k])
          .map((k) => materials[k].name)
          .join(", "),
    );
  }
  const mixAgain = () => update({ ...mix, mixed: true, seconds: 0 }, "", true);
  const retry = () => {
    update(fresh(mix.mission), "Temiz kap hazır.");
    props.top();
  };
  const action = (
    id: string,
    label: string,
    press: () => void,
    disabled = false,
    active?: boolean,
  ): Action => ({ id, label, press, disabled, active });
  const tabs = [
    "Malzemeler",
    "Araçlar",
    "Kap (" + result.ids.length + ")",
    "Görevler",
  ].map((label, i) =>
    action(
      "tab-" + i,
      label,
      () => {
        setTab(i);
        say("");
      },
      false,
      tab === i,
    ),
  );
  const groups = shelves.map((label, i) =>
    action(
      "shelf-" + i,
      label,
      () => {
        setShelf(i);
        select(materialIds.find((k) => materials[k].shelf === i)!);
      },
      false,
      shelf === i,
    ),
  );
  const amounts = doses(id).map((n) =>
    action(
      "amount-" + n,
      fmt(n) + " " + unit(id),
      () => setDose(n),
      false,
      n === dose,
    ),
  );
  const tools = [
    action("tare", "Dara al", () =>
      update(
        { ...mix, tare: emptyMass + result.mass },
        "Terazi sıfırlandı. Sonraki kütle değişimini okuyabilirsin.",
      ),
    ),
    action(
      "gross",
      "Darayı kaldır",
      () => update({ ...mix, tare: 0 }, "Boş kabın kütlesi 82,40 g."),
      mix.tare === 0,
    ),
    action(
      "ph",
      "pH kâğıdı",
      () =>
        say(
          "pH kâğıdı · " +
            result.ph +
            ". Yalnızca asit ve baz örnekleri için nitel sonuç verir.",
        ),
      empty,
    ),
    action("magnet", "Mıknatıs", () => filter(true), empty),
    action("filter", "Süzgeç", () => filter(false), empty),
    action(
      "time",
      "10 sn beklet",
      () =>
        update(
          { ...mix, seconds: mix.seconds + 10 },
          "Sanal süre 10 saniye ilerledi.",
        ),
      empty || mix.seconds >= 60,
    ),
    action(
      "lens",
      "Büyüteç",
      () =>
        say(
          result.grains.length
            ? "Görünen taneler · " +
                result.grains.map((k) => materials[k].name).join(", ")
            : result.layered
              ? "İki ayrı sıvı katmanı var."
              : "Görünür iri tane yok.",
        ),
      empty,
    ),
  ];
  const heat = [10, 22, 40].map((n) =>
    action(
      "temp-" + n,
      n + " °C",
      () =>
        update(
          { ...mix, temperature: n },
          "Su banyosu hedef sıcaklığa ulaştı. Hayal rafındaki Şafak damlasıyla renk değişimini gözlemle.",
        ),
      false,
      n === mix.temperature,
    ),
  );
  const goals = missions.map((t, i) =>
    action(
      "goal-" + i,
      t.title,
      () => {
        update(fresh(i), "", false, true);
        setTab(0);
        props.top();
      },
      false,
      i === mix.mission,
    ),
  );
  const menu = [
    action(
      "undo",
      "Geri al",
      () => {
        const previous = undo.at(-1);
        if (previous) {
          m.setBench(previous);
          remember(undo.slice(0, -1));
          play(0);
          say("");
          reveal(false);
        }
      },
      !undo.length,
    ),
    action(
      "retry",
      "Tekrar dene",
      retry,
      empty && !mix.tare && mix.temperature === 22,
    ),
    action(
      "answer",
      answer ? "Cevabı gizle" : "Cevabı gör",
      () => reveal(!answer),
      false,
      answer,
    ),
    action(
      "save",
      "Deftere ekle",
      () => {
        m.keepMix(mix);
        say("Deney defterine eklendi.");
      },
      empty,
    ),
  ];
  const modes = [
    action("2d", "2D", () => m.toggle3d(false), false, !m.view3d),
    action(
      "3d",
      "3D",
      () => m.toggle3d(true),
      !m.graphics || props.reader.lite,
      m.view3d,
    ),
  ];
  const rotate = [
    action("left", "Sola çevir", () => m.rotate(m.angle - 0.5)),
    action("right", "Sağa çevir", () => m.rotate(m.angle + 0.5)),
  ];
  const description =
    contentsText(mix.contents) +
    ". Terazi " +
    grams(result.reading) +
    ". " +
    (mix.mixed ? effectNames[result.effect] : "");
  const data = [
    ["Hassas terazi", grams(result.reading)],
    ["Sıvı hacmi", fmt(result.volume) + " mL"],
    ["Termometre", mix.temperature + " °C"],
    ["Kronometre", mix.seconds + " sn"],
  ];
  return {
    m,
    mix,
    result,
    empty,
    tab,
    id,
    dose,
    choices,
    select,
    mission,
    explanation:
      mix.mission === 0 && result.ids.length > 1
        ? (mix.mixed
            ? "Gözlemin açıklaması · "
            : "Karıştırınca beklenen sonuç · ") +
          observe({ ...mix, mixed: true }, props.grade).findings.join(" ")
        : mission.answer,
    answer,
    notice,
    pulse,
    tabs,
    groups,
    amounts,
    tools,
    heat,
    goals,
    menu,
    modes,
    rotate,
    description,
    data,
    pour: action("add", materials[id].name + " ekle", pour),
    stir: action("stir", "Karıştır", mixAgain, result.ids.length < 2),
    contents: result.ids.map((k) =>
      action(
        "remove-" + k,
        materials[k].name +
          " · " +
          fmt(mix.contents[k]!) +
          " " +
          unit(k) +
          " çıkar",
        () => remove(k),
      ),
    ),
    dispenser: unit(id) === "g" ? "Mikro kaşık" : dose <= 1 ? "Pipet" : "Mezür",
    status: mix.mixed
      ? effectNames[result.effect]
      : empty
        ? "Kap boş"
        : "Kapta " + result.ids.length + " malzeme",
  };
}
export type WorkshopState = ReturnType<typeof useWorkshop>;
export function useMixFrame(pulse: number, reduced: boolean) {
  const [t, frame] = useState(1);
  useEffect(() => {
    if (!pulse || reduced) {
      frame(1);
      return;
    }
    const start = Date.now();
    frame(0);
    const timer = setInterval(() => {
      const t = Math.min(1, (Date.now() - start) / 1600);
      frame(t);
      if (t === 1) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, [pulse, reduced]);
  return t;
}
