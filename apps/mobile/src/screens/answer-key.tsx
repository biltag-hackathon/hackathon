import { Text } from "./type";
import { StyleSheet, View } from "react-native";
import { renk } from "./theme";

export type KeyQuestion = {
  prompt: string;
  options: string[];
  correct: number;
  why: string;
};

/** Teachers read a test with its answers instead of solving it. */
export function AnswerKey({
  questions,
  large,
}: {
  questions: KeyQuestion[];
  large?: boolean;
}) {
  const size = (n: number) => ({ fontSize: n * (large ? 1.2 : 1) });
  return (
    <View style={{ gap: 12 }} testID="answer-key">
      <Text accessibilityRole="header" style={[c.strong, size(19)]}>
        Cevap anahtarı
      </Text>
      <Text style={[c.meta, size(14)]}>
        Öğrencilerin çözeceği {questions.length} soru. Doğru seçenek işaretli.
      </Text>
      {questions.map((q, i) => (
        <View key={i} style={{ gap: 6 }}>
          <Text style={[c.strong, size(16)]}>
            {i + 1}. {q.prompt}
          </Text>
          {q.options.map((o, j) => {
            const right = j === q.correct;
            return (
              <View
                key={j}
                style={[c.option, right && c.right]}
                accessibilityLabel={
                  "ABCD"[j] + ". " + o + (right ? ", doğru seçenek" : "")
                }
              >
                <Text
                  style={[size(15), right ? c.strong : { color: renk.ink }]}
                >
                  {"ABCD"[j] + ". " + o + (right ? "  ✓" : "")}
                </Text>
              </View>
            );
          })}
          {!!q.why && <Text style={[c.meta, size(14)]}>{q.why}</Text>}
        </View>
      ))}
    </View>
  );
}
const c = StyleSheet.create({
  strong: { color: renk.ink, fontWeight: "800" },
  meta: { color: "#5b6b66" },
  option: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#dbe5eb",
  },
  right: { borderColor: "#078979", backgroundColor: "#e1f6ed" },
});
