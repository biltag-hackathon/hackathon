import { Text } from "./type";
import { covers } from "./covers";
import { LabCanvas as Canvas, useTurntable } from "./graphics";
import { Image } from "react-native";
import { Workshop, WorkshopCard } from "./workshop";
import { contentsText } from "@esitai/shared/src/workshop";
import { BannerFill } from "./surface";
import { useEffect, useState } from "react";
import {
  Pressable,
  View,
  StyleSheet,
  Platform,
  AccessibilityInfo,
} from "react-native";
import { requireOptionalNativeModule } from "expo";
import { SvgXml } from "react-native-svg";
import Storage from "expo-sqlite/kv-store";
import { ArrowRight, Check } from "lucide-react-native";
import {
  labs,
  ids,
  stages,
  settingText,
  describeLab,
  comparison,
  resultText,
  feedback,
  sharingNotice,
} from "@esitai/shared/src/lab";
import {
  type LabProps,
  type Lab,
  useLab,
  assessment,
  reportLine,
  dateLabel,
} from "@esitai/shared/src/use-lab";
import { diagram, useFrameTime } from "@esitai/shared/src/lab-figure";
import { LabBoundary } from "@esitai/shared/src/lab-boundary";
import { client } from "./account";
import { renk } from "./theme";

const device = {
  getItem: (k: string) => Storage.getItem(k),
  setItem: (k: string, v: string) => Storage.setItem(k, v),
  api:
    process.env.EXPO_PUBLIC_API_URL ??
    (__DEV__
      ? Platform.OS === "android"
        ? "http://10.0.2.2:8100"
        : "http://127.0.0.1:8100"
      : undefined),
};
const pine = renk.pineKoyu,
  ink = renk.ink;
function Scene({ m, reader }: { m: Lab; reader: LabProps["reader"] }) {
  const [reduce, set] = useState(true);
  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(set);
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", set);
    return () => sub.remove();
  }, []);
  const frame = useFrameTime(m.run, m.pulse, reduce || reader.lite);
  const draw = (
    <SvgXml width="100%" height="100%" xml={diagram(m.run, frame)} />
  );
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={describeLab(m.run)}
      {...useTurntable(m)}
      style={[s.scene, { backgroundColor: m.lab.tint }]}
    >
      {m.view3d ? (
        <LabBoundary
          onFailure={() => m.toggle3d(false)}
          fallback={
            <>
              {draw}
              <Text style={{ position: "absolute", bottom: 4 }}>
                3B kullanılamıyor
              </Text>
            </>
          }
        >
          <Canvas preview={draw} run={m.run} frame={frame} angle={m.angle} />
        </LabBoundary>
      ) : (
        draw
      )}
    </View>
  );
}
export function Laboratory(props: LabProps) {
  const m = useLab(
    props,
    device,
    client,
    !!requireOptionalNativeModule("ExpoGL"),
  );
  const { journal, page, run, phase, result, task, lab } = m;
  const teacher = props.role === "teacher",
    r = props.reader;
  const f = (size: number) => ({
    fontSize: size * (r.large ? 1.2 : 1),
    lineHeight: Math.ceil(
      size * (r.large ? 1.2 : 1) * (r.readable || r.spacing ? 1.85 : 1.4),
    ),
    color: r.contrast ? "black" : ink,
  });
  const p = (text: string) => <Text style={f(15)}>{text}</Text>;
  const note = (text: string) => (
    <Text accessibilityLiveRegion="polite" style={[f(15), s.note]}>
      {text}
    </Text>
  );
  const title = (text: string) => (
    <Text accessibilityRole="header" style={[f(19), s.bold]}>
      {text}
    </Text>
  );
  function b(
    id: string,
    label: string,
    onPress: () => void,
    active = false,
    disabled = false,
    primary = false,
  ) {
    return (
      <Pressable
        key={id}
        accessibilityRole="button"
        testID={"lab-" + id}
        accessibilityLabel={label}
        accessibilityState={{ selected: active, disabled }}
        onPress={onPress}
        disabled={disabled}
        style={[
          s.button,
          {
            minHeight: r.targets ? 60 : 46,
            borderColor: r.contrast ? "black" : "#7b998f",
            backgroundColor: active ? pine : primary ? "#ffcb5a" : "white",
            opacity: disabled ? 0.55 : 1,
          },
        ]}
      >
        {active && <Check color="white" size={16} />}
        <Text
          style={[
            f(15),
            s.bold,
            {
              color: active ? "white" : r.contrast ? "black" : ink,
              flexShrink: 1,
            },
          ]}
        >
          {label}
        </Text>
      </Pressable>
    );
  }
  return (
    <>
      {page === "workshop" ? (
        title("Karışım atölyesi")
      ) : (
        <View style={[s.box, { overflow: "hidden" }]}>
          <BannerFill contrast={r.contrast} />
          <Text
            style={[f(12), s.bold, { letterSpacing: 1.8, color: "#b7f0d6" }]}
          >
            FEN BİLİMLERİ
          </Text>
          <Text
            accessibilityRole="header"
            style={[f(23), s.bold, { color: "white" }]}
          >
            {page === "run"
              ? task.title
              : page === "list"
                ? "Sanal laboratuvar"
                : page === "history"
                  ? "Deney defterim"
                  : teacher
                    ? "Sınıf deneyleri"
                    : "Paylaştığım deneyler"}
          </Text>
          <Text style={[f(13), { color: "#dcf2e7" }]}>
            {m.saved ||
              (m.ready ? "Cihazda çalışır" : "Deneyler hazırlanıyor…")}
          </Text>
        </View>
      )}
      <View style={s.row}>
        {page !== "list" && b("list", "Deneyler", () => m.navigate("list"))}
        {page !== "history" &&
          b("history", "Deney defterim", () => m.navigate("history"))}
        {props.role !== "guest" &&
          b(
            "shared",
            page === "shared"
              ? "Yenile"
              : teacher
                ? "Sınıf deneyleri"
                : "Paylaşımlarım",
            m.reload,
            false,
            m.busy,
          )}
      </View>
      {page !== "run" && !!m.message && note(m.message)}
      {page === "workshop" && (
        <>
          <Workshop m={m} props={props} />
          {!!m.saved && note(m.saved)}
        </>
      )}
      {page === "list" && m.ready && (
        <>
          <WorkshopCard reader={r} open={() => m.navigate("workshop")} />
          <View style={s.row}>
            {b("basic", "Temel deneyler", () => m.change(false), !m.extra)}
            {journal.pack
              ? b("extra", "Ek görevler", () => m.change(true), m.extra)
              : b(
                  "download",
                  m.busy ? "İndiriliyor…" : "4 ek görev indir",
                  m.download,
                  false,
                  m.busy,
                )}
          </View>
          {ids.map((id) => {
            const l = labs[id],
              axis = m.extra ? 1 : 0,
              t = axis && journal.pack ? journal.pack[id] : l;
            const progress = journal.drafts.some(
              (d) => d.id === id && d.axis === axis,
            )
              ? "Devam et"
              : journal.history.some((d) => d.id === id && d.axis === axis)
                ? "Tekrarla"
                : "Başla";
            return (
              <Pressable
                key={id}
                accessibilityRole="button"
                testID={"lab-" + id}
                accessibilityLabel={t.title}
                accessibilityHint={progress}
                style={[s.card, r.contrast && { borderColor: "black" }]}
                onPress={() => m.open(id, axis)}
              >
                {!r.lite && (
                  <View
                    style={{
                      width: "36%",
                      backgroundColor: l.tint,
                      justifyContent: "center",
                    }}
                  >
                    <Image
                      source={covers[id]}
                      style={{
                        position: "absolute",
                        width: "100%",
                        height: "100%",
                      }}
                      resizeMode="cover"
                    />
                  </View>
                )}
                <View style={{ flex: 1, gap: 5, padding: 14 }}>
                  <Text style={[f(13), s.bold, { color: l.color }]}>
                    {l.subject}
                  </Text>
                  <Text style={[f(18), s.bold]}>{t.title}</Text>
                  {p(
                    l.controls[axis].label +
                      " ve " +
                      l.metric.toLocaleLowerCase("tr"),
                  )}
                  <View style={s.row}>
                    <Text style={[f(14), s.bold, { color: pine }]}>
                      {progress}
                    </Text>
                    <ArrowRight size={16} color={pine} />
                  </View>
                </View>
              </Pressable>
            );
          })}
          {p(
            "Her deneyde bir tahmin yap, iki ölçüm al ve sonuçları karşılaştır. Temel paket ve indirdiğin görevler çevrimdışı da çalışır.",
          )}
        </>
      )}
      {page === "history" && (
        <>
          {journal.mixtures.map(({ mix, time }, i) =>
            b(
              "mixture-" + i,
              "Karışım · " +
                dateLabel(time) +
                " · " +
                contentsText(mix.contents),
              () => {
                m.setBench(mix);
                m.navigate("workshop");
              },
            ),
          )}
          {!journal.mixtures.length &&
            !journal.history.length &&
            p("Tamamladığın deneyler burada görünecek.")}
          {journal.history.map((item, i) =>
            b(
              "history-" + i,
              item.title +
                " · " +
                dateLabel(item.time) +
                "\n" +
                assessment(item.pre, item.post),
              () => m.showReport(item),
            ),
          )}
        </>
      )}
      {page === "shared" && (
        <>
          {!m.shared.length &&
            !m.busy &&
            !m.message &&
            p("Henüz paylaşılan sonuç yok.")}
          {m.shared.map((x, i) => (
            <View style={s.box} key={x.id}>
              {title(x.course + " · " + x.name + " · " + labs[x.lab].title)}
              {p(dateLabel(x.sent) + " · " + assessment(x.pre, x.post))}
              {p(reportLine(x))}
              {!teacher &&
                b(
                  "remove-" + i,
                  "Paylaşımı kaldır",
                  () => m.remove(x.id),
                  false,
                  m.busy,
                )}
            </View>
          ))}
        </>
      )}
      {page === "run" && (
        <>
          <Text accessibilityLiveRegion="polite" style={[f(15), s.bold]}>
            {Object.keys(stages).indexOf(phase) + 1} / 4 · {stages[phase]}
          </Text>
          <View style={s.box}>
            <Scene m={m} reader={r} />
            {r.descriptions && p(describeLab(run))}
            {!r.lite && !!requireOptionalNativeModule("ExpoGL") && (
              <View style={s.row}>
                {b(
                  "3d",
                  m.view3d ? "Çizime dön" : "3B görünüm",
                  () => m.toggle3d(!m.view3d),
                  m.view3d,
                )}
                {m.view3d && (
                  <>
                    {b("left", "Sola çevir", () => m.rotate(m.angle - 0.45))}
                    {b("right", "Sağa çevir", () => m.rotate(m.angle + 0.45))}
                  </>
                )}
              </View>
            )}
            {phase === "measure" && (
              <>
                {title(run.first ? "İkinci ölçüm" : "İlk ölçüm")}
                {p(m.instruction)}
                {lab.controls.map((c, i) => (
                  <View key={i} style={{ gap: 8 }}>
                    <Text style={[f(14), s.bold]}>
                      {c.label} · {i === run.axis ? "Değiştir" : "Sabit tut"}
                    </Text>
                    <View style={s.row}>
                      {c.options.map((o, j) =>
                        b(
                          "set-" + i + "-" + j,
                          o,
                          () => m.changeSetting(i, j),
                          run.setting[i] === j,
                        ),
                      )}
                    </View>
                  </View>
                ))}
                {run.id === "circuit" &&
                  b(
                    "switch",
                    run.closed
                      ? "Anahtar kapalı · Akım var"
                      : "Anahtar açık · 0 A",
                    m.switchCircuit,
                    run.closed,
                  )}
              </>
            )}
            {run.first &&
              [run.first, run.second].map(
                (v, i) =>
                  v && (
                    <View key={i} accessible style={s.reading}>
                      {p(i + 1 + ". ölçüm · " + settingText(run.id, v))}
                      <Text style={[f(16), s.bold]}>
                        {lab.metric} · {resultText(run.id, v)}
                      </Text>
                    </View>
                  ),
              )}
            {phase !== "result" && !!m.message && note(m.message)}
            {phase === "measure" && (
              <>
                {b(
                  "measure",
                  run.first ? "İkinci ölçümü al" : "İlk ölçümü al",
                  m.record,
                  false,
                  false,
                  true,
                )}
                {b("reset", "İlk ayarlara dön", m.reset)}
                {b("hint", "İpucu al", m.help, false, m.busy)}
                {!!m.hint && note(m.hint)}
              </>
            )}
            {run.first &&
              run.second &&
              p(comparison(run.id, run.axis, run.first, run.second))}
            {(phase === "before" || phase === "after") && (
              <>
                {title(m.question.prompt)}
                {m.question.choices.map((label, i) =>
                  b(phase + "-" + i, "ABC"[i] + " · " + label, () =>
                    m.answer(i),
                  ),
                )}
              </>
            )}
            {result && (
              <>
                {title(assessment(result.pre, result.post))}
                {feedback(result, task).map((text, i) => (
                  <View key={i}>{i > 1 ? note(text) : p(text)}</View>
                ))}
                {b(
                  "retry",
                  "Deneyi tekrarla",
                  () => m.open(run.id, run.axis, true),
                  false,
                  false,
                  true,
                )}
                {props.role === "student" && props.rooms.length > 0 && (
                  <>
                    {title("Sonucu paylaş")}
                    {props.rooms.map((room, i) =>
                      b(
                        "room-" + i,
                        room.name + " · " + room.teacher,
                        () => m.chooseRoom(room.id),
                        room.id === m.room,
                      ),
                    )}
                    {p(sharingNotice)}
                    {b(
                      "send",
                      "Öğretmenimle paylaş",
                      m.share,
                      false,
                      !m.room || m.busy,
                    )}
                    {!!m.message && note(m.message)}
                  </>
                )}
              </>
            )}
            {phase !== "before" && (
              <View style={{ gap: 5 }}>
                {title("Model nasıl çalışır?")}
                {p(lab.model)}
              </View>
            )}
          </View>
        </>
      )}
    </>
  );
}
const s = StyleSheet.create({
  box: {
    borderRadius: 19,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#d2e1da",
    padding: 16,
    gap: 13,
  },
  card: {
    borderWidth: 1,
    borderColor: "#d3dfdb",
    backgroundColor: "white",
    flexDirection: "row",
    borderRadius: 18,
    overflow: "hidden",
  },
  button: {
    maxWidth: "100%",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 12,
    flexDirection: "row",
    gap: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  row: { flexDirection: "row", flexWrap: "wrap", gap: 7, alignItems: "center" },
  bold: { fontWeight: "800" },
  scene: {
    aspectRatio: 1.76,
    borderRadius: 13,
    width: "100%",
    overflow: "hidden",
  },
  note: { padding: 12, backgroundColor: "#fff2d0", borderRadius: 10 },
  reading: {
    padding: 12,
    backgroundColor: "#edf6ef",
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: pine,
  },
});
