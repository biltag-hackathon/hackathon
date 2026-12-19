import { Text } from "./type";
import { covers } from "./covers";
import { LabCanvas as Canvas, useTurntable } from "./graphics";
import { Image } from "react-native";
import { requireOptionalNativeModule } from "expo";
import { useRef, useState, useEffect } from "react";
import { View, Pressable, StyleSheet, AccessibilityInfo } from "react-native";
import { SvgXml } from "react-native-svg";
import { ArrowRight } from "lucide-react-native";
import { materials, materialIds, unit, fmt } from "@esitai/shared/src/workshop";
import { benchDrawing, vial } from "@esitai/shared/src/workshop-art";
import {
  useWorkshop,
  useMixFrame,
  type Action,
  type WorkshopState,
} from "@esitai/shared/src/use-workshop";
import { LabBoundary } from "@esitai/shared/src/lab-boundary";
import type { LabProps, Lab } from "@esitai/shared/src/use-lab";
const hasGL = !!requireOptionalNativeModule("ExpoGL");

export function WorkshopCard({
  open,
  reader,
}: {
  open: () => void;
  reader: LabProps["reader"];
}) {
  return (
    <Pressable
      accessibilityRole="button"
      testID="lab-workshop"
      accessibilityLabel="Karışım atölyesi"
      onPress={open}
      style={s.entry}
    >
      {!reader.lite && (
        <View style={{ width: "31%" }}>
          <Image
            source={covers.bench}
            style={{ width: "100%", height: 90, borderRadius: 14 }}
          />
        </View>
      )}
      <View style={{ flex: 1, gap: 4, paddingVertical: 12 }}>
        <Text
          style={{
            color: "white",
            fontWeight: "800",
            fontSize: reader.large ? 20 : 17,
          }}
        >
          Karışım atölyesi
        </Text>
        <Text style={{ color: "#adf3df", fontSize: reader.large ? 16 : 14 }}>
          {materialIds.length} malzeme · 2D ve 3D
        </Text>
      </View>
      <ArrowRight size={20} color="#ffce69" />
    </Pressable>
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
    let alive = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((v) => {
      if (alive) set(v);
    });
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", set);
    return () => {
      alive = false;
      sub.remove();
    };
  }, []);
  const frame = useMixFrame(w.pulse, reduce || reader.lite);
  const scene = { mix: w.mix, result: w.result, angle: w.m.angle, frame };
  const draw = <SvgXml width="100%" height="100%" xml={benchDrawing(scene)} />;
  return (
    <View
      style={s.stage}
      {...useTurntable(w.m)}
      accessible
      accessibilityRole="image"
      accessibilityLabel={w.description}
    >
      {w.m.view3d ? (
        <LabBoundary
          onFailure={() => w.m.toggle3d(false)}
          fallback={
            <>
              {draw}
              <Text
                style={{
                  position: "absolute",
                  bottom: 2,
                  backgroundColor: "white",
                }}
              >
                3D açılamadı. 2D çizim gösteriliyor.
              </Text>
            </>
          }
        >
          <Canvas preview={draw} {...scene} />
        </LabBoundary>
      ) : (
        draw
      )}
    </View>
  );
}
export function Workshop({ m, props }: { m: Lab; props: LabProps }) {
  const shelfTop = useRef(0);
  const w = useWorkshop(m, props),
    r = props.reader;
  const font = (size: number) => ({
    color: r.contrast ? "black" : "#163443",
    fontSize: size * (r.large ? 1.2 : 1),
    lineHeight: Math.ceil(
      size * (r.large ? 1.2 : 1) * (r.spacing || r.readable ? 1.85 : 1.38),
    ),
  });
  const title = (str: string) => (
    <Text style={[font(17), s.bold]} accessibilityRole="header">
      {str}
    </Text>
  );
  const note = (str: string) => (
    <Text accessibilityLiveRegion="polite" style={font(14)}>
      {str}
    </Text>
  );
  const button = (a: Action) => {
    const dark = a.active || a.id === "add",
      gold = a.id.startsWith("stir") || (dark && r.contrast);
    return (
      <Pressable
        key={a.id}
        testID={"mix-" + a.id}
        accessibilityRole="button"
        accessibilityLabel={a.label}
        accessibilityState={{ disabled: a.disabled, selected: a.active }}
        disabled={a.disabled}
        onPress={a.press}
        style={({ pressed }) => [
          s.btn,
          {
            minHeight: r.targets ? 60 : 44,
            backgroundColor: gold ? "#ffd16a" : dark ? "#006d60" : "white",
            borderColor: r.contrast
              ? "black"
              : dark
                ? "#006d60"
                : gold
                  ? "#e9b547"
                  : "#bed1d9",
            opacity: a.disabled ? 0.55 : pressed ? 0.76 : 1,
          },
        ]}
      >
        <Text
          style={[
            font(14),
            s.bold,
            { textAlign: "center", color: dark && !gold ? "white" : "#143441" },
          ]}
        >
          {a.label}
        </Text>
      </Pressable>
    );
  };
  const row = (buttons: Action[]) => (
    <View style={s.row}>{buttons.map(button)}</View>
  );
  return (
    <>
      <View style={s.panel}>
        <View style={[s.row, { justifyContent: "space-between" }]}>
          {title(w.mission.title)}
          {row(hasGL ? w.modes : w.modes.slice(0, 1))}
        </View>
        {w.mix.mission !== 0 && note(w.mission.goal)}
        {!hasGL
          ? note("Bu cihazda 2D çizim kullanılıyor.")
          : r.lite && note("3D için Hafif görünümü kapat.")}
        <Stage w={w} reader={r} />
        {m.view3d && row(w.rotate)}
        {r.descriptions && note(w.description)}
        <View style={s.row}>
          {w.data.map(([label, value]) => (
            <View key={label} style={s.reading}>
              <Text style={font(12)}>{label}</Text>
              <Text style={[font(16), s.bold]}>{value}</Text>
            </View>
          ))}
        </View>
        {row([
          {
            id: "jump",
            label: "Raftan seç",
            press: () => {
              w.tabs[0].press();
              requestAnimationFrame(() => props.scroll?.(shelfTop.current));
            },
          },
          w.stir,
        ])}
        {row([w.menu[0], w.menu[1]])}
        <View style={s.feedback}>
          {title((w.result.solved ? "Görev tamamlandı! " : "") + w.status)}
          {!!w.notice && note(w.notice)}
          {w.mix.mixed &&
            w.mix.mission !== 0 &&
            w.result.findings.map((t) => (
              <Text key={t} style={font(14)}>
                {t}
              </Text>
            ))}
        </View>
        {row(w.menu.slice(2))}
        {w.answer && (
          <View style={[s.feedback, { backgroundColor: "#fff2cd" }]}>
            {title("Nasıl olur?")}
            {note(w.explanation)}
          </View>
        )}
      </View>
      <View
        style={s.panel}
        onLayout={(e) => {
          shelfTop.current = e.nativeEvent.layout.y;
        }}
      >
        <View style={s.row}>
          {w.tabs.map((a) => (
            <View key={a.id} style={{ flexBasis: "46%", flexGrow: 1 }}>
              {button(a)}
            </View>
          ))}
        </View>
        {w.tab === 0 ? (
          <>
            {row(w.groups)}
            <View style={s.row}>
              {w.choices.map((id) => (
                <Pressable
                  key={id}
                  testID={"mix-item-" + id}
                  accessibilityRole="button"
                  accessibilityLabel={materials[id].name}
                  onPress={() => w.select(id)}
                  accessibilityState={{ selected: w.id === id }}
                  style={[
                    s.btn,
                    {
                      flexBasis: r.large ? "45%" : "30%",
                      backgroundColor:
                        w.id === id
                          ? r.contrast
                            ? "#ffe66c"
                            : "#def5eb"
                          : "#f7fafd",
                      borderColor: w.id === id ? "#006d60" : "#d4e1ec",
                      borderWidth: w.id === id ? 2 : 1,
                    },
                  ]}
                >
                  {!r.lite && <SvgXml width={43} height={44} xml={vial(id)} />}
                  <Text style={[font(13), s.bold, { textAlign: "center" }]}>
                    {materials[id].name}
                  </Text>
                </Pressable>
              ))}
            </View>
            {title(w.dispenser + " · " + fmt(w.dose) + " " + unit(w.id))}
            {row(w.amounts)}
            {button(w.pour)}
            {note(w.notice || w.status)}
            {button({
              ...w.stir,
              id: "stir-bottom",
              label: "Karıştır ve göster",
            })}
          </>
        ) : w.tab === 1 ? (
          <>
            {title("Ölç ve ayır")}
            {note(
              "Boş kap 82,40 g. Terazinin duyarlılığı 0,01 g. Mezür yalnızca eklenen sıvı hacmini gösterir.",
            )}
            {row(w.tools)}
            {title("Su banyosu")}
            {row(w.heat)}
            {note(w.notice || "Sanal süreyi ve sıcaklığı değiştir.")}
          </>
        ) : w.tab === 2 ? (
          <>
            {title("Kabın içindekiler")}
            {note(
              w.empty
                ? "Henüz malzeme eklemedin."
                : "Bir malzemenin tamamını çıkarmak için adına dokun.",
            )}
            {w.contents.map(button)}
          </>
        ) : (
          <>
            {title("Bir görev seç")}
            {note(
              "Her görev temiz bir kapla başlar. Önceki karışımını saklamak için deftere ekle.",
            )}
            {w.goals.map(button)}
          </>
        )}
        {note(
          "Bu bir simülasyondur. Ölçümler ve renkler temsilidir. Karışımları gerçek malzemelerle deneme.",
        )}
      </View>
    </>
  );
}
const s = StyleSheet.create({
  entry: {
    backgroundColor: "#12304b",
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    paddingHorizontal: 12,
    borderRadius: 17,
  },
  stage: {
    aspectRatio: 460 / 260,
    width: "100%",
    backgroundColor: "#12304b",
    borderRadius: 14,
    overflow: "hidden",
  },
  bold: { fontWeight: "800" },
  panel: {
    gap: 10,
    padding: 13,
    backgroundColor: "white",
    borderColor: "#d7e2e9",
    borderWidth: 1,
    borderRadius: 18,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    alignItems: "stretch",
  },
  btn: {
    minHeight: 46,
    minWidth: 44,
    maxWidth: "100%",
    borderRadius: 11,
    borderWidth: 1,
    paddingHorizontal: 9,
    paddingVertical: 7,
    alignItems: "center",
    justifyContent: "center",
    flexGrow: 1,
    gap: 4,
  },
  reading: {
    flexBasis: "45%",
    flexGrow: 1,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "#edf5fa",
  },
  feedback: {
    gap: 5,
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#e2f5ef",
  },
});
