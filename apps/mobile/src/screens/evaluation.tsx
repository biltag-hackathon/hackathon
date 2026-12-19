import { Text } from "./type";
import { useState, useEffect } from "react";
import { View, Pressable, StyleSheet } from "react-native";
import { ArrowLeft, Check } from "lucide-react-native";
import { resultLine } from "@esitai/shared/src/evaluation";
import { type Coach, sourceName } from "@esitai/shared/src/use-assistant";
import { renk } from "./theme";

const ink = renk.ink,
  pine = renk.pine;
export function Evaluation({
  coach,
  busy,
  error,
  top,
  font,
}: {
  coach: Coach;
  busy: boolean;
  error: string;
  top: () => void;
  font: (n: number) => { fontSize: number; lineHeight: number };
}) {
  const v = coach.review!;
  const [choice, select] = useState<number | null>(null);
  const [solutions, show] = useState(false);
  useEffect(() => {
    select(null);
    show(false);
    top();
  }, [v.phase, v.step, v.current?.method]);
  const go = (
    label: string,
    id: string,
    action: () => void,
    disabled = false,
  ) => (
    <Pressable
      testID={id}
      accessibilityRole="button"
      disabled={busy || disabled}
      accessibilityState={{ disabled: busy || disabled }}
      style={[c.go, (busy || disabled) && { backgroundColor: "#e3ebe4" }]}
      onPress={action}
    >
      <Text style={[font(15), c.bold]}>{label}</Text>
    </Pressable>
  );
  return (
    <>
      <View style={c.line}>
        <Pressable
          testID="eval-back"
          accessibilityRole="button"
          disabled={busy}
          onPress={() => {
            coach.close();
            top();
          }}
          style={c.link}
        >
          <ArrowLeft size={19} color={pine} />
          <Text style={[font(14), c.bold, { color: pine }]}>Asistana dön</Text>
        </Pressable>
        <Text style={font(14)}>Öğrenme kontrolü</Text>
      </View>
      {!!error && (
        <Text accessibilityRole="alert" style={font(15)}>
          {error}
        </Text>
      )}
      <View style={c.box}>
        <View style={c.band}>
          <Text style={[font(13), { color: "#d1efdd" }]}>
            {v.level} · Kesirler
          </Text>
          <Text
            accessibilityRole="header"
            style={[font(22), c.bold, { color: "white" }]}
          >
            {v.topic}
          </Text>
          <View style={{ flexDirection: "row", gap: 6 }}>
            {["Ön kontrol", "Anlatım", "Son kontrol", "Sonuç"].map((l, i) => (
              <View
                key={l}
                style={{
                  flex: 1,
                  borderTopWidth: 4,
                  paddingTop: 5,
                  borderColor: v.progress >= i + 1 ? "#ffcb5a" : "#ffffff50",
                }}
              >
                <Text
                  style={[
                    font(12),
                    {
                      color: "white",
                      fontWeight: v.progress === i + 1 ? "800" : "500",
                    },
                  ]}
                >
                  {l}
                </Text>
              </View>
            ))}
          </View>
        </View>
        <View style={c.body}>
          <Text
            testID="eval-title"
            accessibilityRole="header"
            accessibilityLiveRegion="polite"
            style={[font(19), c.bold]}
          >
            {v.title}
            {v.step && " · " + v.step}
          </Text>
          <Text style={[font(15), { color: "#455f56" }]}>{v.message}</Text>
          {v.question && (
            <>
              <Text style={[font(16), c.bold]}>{v.question[0]}</Text>
              <View style={c.line}>
                {v.question[1].map((o, i) => (
                  <Pressable
                    key={i}
                    testID={"eval-option-" + i}
                    accessibilityRole="button"
                    accessibilityState={{
                      selected: choice === i,
                      disabled: busy,
                    }}
                    disabled={busy}
                    onPress={() => select(i)}
                    style={[
                      c.option,
                      choice === i && {
                        backgroundColor: "#dff2e8",
                        borderColor: pine,
                      },
                    ]}
                  >
                    <Text style={[font(16), c.bold]}>{o}</Text>
                    {choice === i && <Check color={pine} size={17} />}
                  </Pressable>
                ))}
              </View>
              {go(
                busy ? "Kaydediliyor…" : "Cevabı kaydet",
                "eval-submit",
                () => choice !== null && coach.answer(choice),
                choice === null,
              )}
            </>
          )}
          {v.phase === "lesson" && v.current && (
            <View style={c.teaching}>
              <Text style={[font(13), c.bold, { color: pine }]}>
                {v.method} · {sourceName(v.current)}
              </Text>
              <Text style={[font(16), { color: ink }]}>{v.current.text}</Text>
            </View>
          )}
          {!v.question &&
            v.results.map((r, i) => (
              <View key={r.method} style={c.result}>
                <Text style={[font(13), { color: "#455f56" }]}>
                  {i + 1}. yöntem · {sourceName(r)}
                </Text>
                <Text style={[font(15), c.bold]}>{resultLine(r)}</Text>
                {r.after !== undefined &&
                  [r.before, r.after].map((n, j) => (
                    <View key={j} style={c.bar}>
                      <View
                        style={{
                          backgroundColor: j ? pine : "#ffcb5a",
                          width: (n * 50 + "%") as `${number}%`,
                          height: 7,
                        }}
                      />
                    </View>
                  ))}
              </View>
            ))}
          {!!v.time && (
            <Text style={[font(15), c.bold]}>
              {v.time} · Asistan sekmesine dön.
            </Text>
          )}
          {v.phase === "lesson" &&
            go("Son kontrole geç", "eval-read", coach.read)}
          {v.canRestart &&
            go("Yeni kontrol başlat", "eval-restart", coach.restart)}
          {v.solutions.length > 0 && (
            <>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ expanded: solutions }}
                onPress={() => show(!solutions)}
                style={c.link}
              >
                <Text style={[font(14), c.bold, { color: pine }]}>
                  {solutions
                    ? "Çözümleri gizle"
                    : "Çözümleri incele (" + v.solutions.length + ")"}
                </Text>
              </Pressable>
              {solutions &&
                v.solutions.map((msg, i) => (
                  <Text key={i} style={font(15)}>
                    {msg}
                  </Text>
                ))}
            </>
          )}
          {!v.question && (
            <Text style={[font(13), { color: "#455f56" }]}>
              Bu sonuçlar bu cihazdaki kısa çalışmana ait. Ders puanın değişmez.
            </Text>
          )}
        </View>
      </View>
    </>
  );
}
const c = StyleSheet.create({
  line: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
    justifyContent: "space-between",
    alignItems: "center",
  },
  link: { flexDirection: "row", alignItems: "center", minHeight: 44, gap: 6 },
  bold: { fontWeight: "800", color: ink, letterSpacing: -0.3 },
  box: {
    overflow: "hidden",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e1e5de",
    backgroundColor: "white",
  },
  band: { padding: 16, gap: 8, backgroundColor: "#075645" },
  body: { padding: 16, gap: 14 },
  option: {
    flexDirection: "row",
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    minWidth: 68,
    minHeight: 48,
    gap: 5,
    borderWidth: 1,
    borderColor: "#c9d9d1",
    borderRadius: 12,
    padding: 8,
  },
  go: {
    backgroundColor: "#ffcb5a",
    padding: 13,
    borderRadius: 13,
    alignItems: "center",
  },
  teaching: {
    backgroundColor: "#eaf6ee",
    borderRadius: 16,
    padding: 14,
    gap: 10,
  },
  result: { paddingTop: 12, borderTopWidth: 1, borderColor: "#e1e5de", gap: 6 },
  bar: {
    height: 7,
    overflow: "hidden",
    backgroundColor: "#edf1ee",
    borderRadius: 5,
  },
});
