import { Text } from "./type";
import { Platform, Pressable, StyleSheet, View } from "react-native";
import type { QuizHelp } from "@esitai/shared/src/use-quiz-help";

export const quizApi =
  process.env.EXPO_PUBLIC_API_URL ??
  (__DEV__
    ? Platform.OS === "android"
      ? "http://10.0.2.2:8100"
      : "http://127.0.0.1:8100"
    : undefined);

/** AI hints before answering and an explanation after, within the teacher's rule. */
export function QuizHelper({
  h,
  answered,
  chosen,
  large,
}: {
  h: QuizHelp;
  answered: boolean;
  chosen?: number;
  large?: boolean;
}) {
  const size = (n: number) => ({ fontSize: n * (large ? 1.2 : 1) });
  const note = (text: string) => (
    <Text accessibilityLiveRegion="polite" style={[c.note, size(14)]}>
      {text}
    </Text>
  );
  const button = (label: string, press: () => void, id: string) => (
    <Pressable
      testID={id}
      accessibilityRole="button"
      accessibilityState={{ disabled: h.busy }}
      disabled={h.busy}
      onPress={press}
      style={({ pressed }) => [
        c.button,
        { opacity: h.busy || pressed ? 0.6 : 1 },
      ]}
    >
      <Text style={[c.buttonText, size(15)]}>
        {h.busy ? "Düşünüyor…" : label}
      </Text>
    </Pressable>
  );
  if (!h.signedIn) return note("Yapay zekâ yardımcısı için giriş yap.");
  if (!h.rule) return null;
  if (h.rule.help === "yok")
    return note(
      "Öğretmenin bu testlerde yapay zekâ yardımını kapattı. Kendine güven!",
    );
  return (
    <View style={{ gap: 8 }}>
      {h.hints.map((text, n) => (
        <View key={n} style={c.hint}>
          <Text style={[c.hintText, size(15)]}>
            {n + 1 + ". ipucu · " + text}
          </Text>
        </View>
      ))}
      {!!h.explanation && (
        <View style={c.hint}>
          <Text style={[c.hintText, size(15)]}>{h.explanation}</Text>
        </View>
      )}
      {!!h.closedText && note(h.closedText)}
      {!!h.problem && note(h.problem)}
      {!answered &&
        h.canHint &&
        button(
          (h.hints.length ? "Bir ipucu daha" : "İpucu iste") +
            " (" +
            h.left +
            " hak)",
          h.hint,
          "quiz-hint",
        )}
      {answered &&
        chosen !== undefined &&
        h.canExplain &&
        button(
          "Yapay zekâ ile açıkla",
          () => h.explain(chosen),
          "quiz-explain",
        )}
    </View>
  );
}
const c = StyleSheet.create({
  note: { color: "#5b6b66" },
  hint: {
    padding: 12,
    backgroundColor: "#fff7dc",
    borderColor: "#f2d98b",
    borderWidth: 1,
    borderRadius: 13,
  },
  hintText: { color: "#3d3200", lineHeight: 22 },
  button: {
    alignSelf: "flex-start",
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: "#e5c55d",
    backgroundColor: "#fffbea",
  },
  buttonText: { color: "#6b4a00", fontWeight: "700" },
});
