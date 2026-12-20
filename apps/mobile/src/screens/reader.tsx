import { Text } from "./type";
import { useRef, useState, useEffect } from "react";
import {
  AccessibilityInfo,
  AppState,
  Modal,
  View,
  ScrollView,
  Pressable,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Accessibility, Check, X } from "lucide-react-native";
import * as Speech from "expo-speech";
import { spoken } from "@esitai/shared/src/reader";
import type { Speaker, Study } from "@esitai/shared/src/use-study";
import { renk } from "./theme";

export const speaker: Speaker = {
  stop: () => {
    void Speech.stop().catch(() => {});
  },
  say(text, language, rate, onDone, onError) {
    Speech.speak(text, { language, rate, onDone, onError, onStopped: onError });
  },
};
const pine = renk.pineKoyu;
function ui(m: Study) {
  const { r, en } = m;
  const color = r.contrast ? "#000" : "#173731";
  const language = en ? "en-US" : "tr-TR";
  const font = (size: number) => ({
    color,
    fontSize: size * (r.large ? 1.2 : 1),
    lineHeight: Math.ceil(
      size * (r.large ? 1.2 : 1) * (r.readable || r.spacing ? 1.9 : 1.42),
    ),
    letterSpacing: r.readable ? 0.7 : 0,
  });
  function b(
    id: string,
    label: string,
    run: () => void,
    on = false,
    disabled = false,
    toggle = false,
  ) {
    return (
      <Pressable
        key={id}
        testID={"reader-" + id}
        disabled={disabled}
        accessibilityLabel={label}
        accessibilityLanguage={language}
        accessibilityRole={toggle ? "switch" : "button"}
        accessibilityState={
          toggle ? { checked: on } : { disabled, selected: on }
        }
        onPress={run}
        style={[
          s.button,
          {
            minHeight: r.targets ? 60 : 46,
            borderColor: r.contrast ? "black" : "#607a70",
            backgroundColor: on ? (r.contrast ? "black" : pine) : "white",
            opacity: disabled ? 0.55 : 1,
          },
        ]}
      >
        <Text
          style={[
            font(15),
            s.strong,
            { flexShrink: 1, color: on ? "white" : color },
          ]}
        >
          {label}
        </Text>
        {on ? (
          <Check color="white" size={20} />
        ) : toggle ? (
          <View style={s.unchecked} />
        ) : null}
      </Pressable>
    );
  }
  return { font, b, language, color };
}
export function ReaderSettings({ m }: { m: Study }) {
  const { r, t } = m,
    { b, font, language } = ui(m);
  const [open, show] = useState(false);
  return (
    <>
      <Pressable
        testID="reader-settings"
        style={s.icon}
        accessibilityRole="button"
        accessibilityLabel="Erişilebilirlik"
        onPress={() => {
          m.sound.stop();
          show(true);
        }}
      >
        <Accessibility color={pine} size={23} />
      </Pressable>
      <Modal
        visible={open}
        presentationStyle="pageSheet"
        onRequestClose={() => show(false)}
      >
        <SafeAreaView
          style={{ flex: 1, backgroundColor: "white" }}
          accessibilityViewIsModal
        >
          <View style={s.top}>
            <Text accessibilityRole="header" style={[font(19), s.strong]}>
              Erişilebilirlik
            </Text>
            <Pressable
              style={s.icon}
              testID="reader-close"
              accessibilityRole="button"
              accessibilityLabel="Kapat"
              onPress={() => show(false)}
            >
              <X color={pine} />
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={s.content}>
            <Text style={font(15)} accessibilityLanguage={language}>
              {t(
                "Bu ayarlar kesir dersleri ve testlerinde birlikte kullanılabilir.",
                "Use these settings together in fraction lessons and quizzes.",
              )}
            </Text>
            <Text style={[font(16), s.strong]}>
              {t("Ders dili", "Lesson language")}
            </Text>
            <View style={s.line}>
              {b("tr", "Türkçe", () => m.language("tr"), !m.en)}
              {b("en", "English", () => m.language("en"), m.en)}
            </View>
            {m.choices.map((c) =>
              b(c.id, c.label, () => m.toggle(c.id), c.enabled, false, true),
            )}
            <Text style={[font(16), s.sample]} accessibilityLanguage={language}>
              {m.l.intro}
            </Text>
            <Text style={font(15)} accessibilityLanguage={language}>
              {t(
                "Cihazın sesle denetim özelliği açıksa düğmenin adını söyleyerek seçebilirsin.",
                "With device voice control enabled, say a button name to select it.",
              )}
            </Text>
            {b("reset", t("Varsayılana dön", "Reset"), m.reset)}
            {b("done", t("Tamam", "Done"), () => show(false), true)}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </>
  );
}
type Props = {
  m: Study;
  quiz: boolean;
  lesson: boolean;
  choice?: number;
  questionIndex: number;
  index: number;
  answer: (n: number) => void;
  retry: () => void;
  /** AI helper shown under the options. */
  helper?: React.ReactNode;
  /** Teachers see this in place of the button that starts the test. */
  answerKey?: React.ReactNode;
};
export function LessonPanel({
  m,
  quiz,
  lesson,
  choice,
  questionIndex,
  index,
  answer,
  retry,
  helper,
  answerKey,
}: Props) {
  const { l, r, t, en, sound, lines } = m,
    { b, font, language, color } = ui(m);
  const header = useRef<React.ComponentRef<typeof Text>>(null),
    feedback = useRef<React.ComponentRef<typeof Text>>(null);
  const [transcript, expand] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      if (header.current)
        AccessibilityInfo.sendAccessibilityEvent(header.current, "focus");
    }, 120);
    return () => clearTimeout(timer);
  }, [index, lesson, quiz, questionIndex, m.step]);
  useEffect(() => {
    if (quiz && choice !== undefined) {
      const timer = setTimeout(() => {
        if (feedback.current)
          AccessibilityInfo.sendAccessibilityEvent(feedback.current, "focus");
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [choice, quiz]);
  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      if (state !== "active") sound.stop();
    });
    return () => sub.remove();
  }, [sound.stop]);
  const readLabel = sound.playing
    ? t("Durdur", "Stop")
    : t("Sesli oku", "Read aloud");
  const read = () => (sound.playing ? sound.stop() : sound.play());
  const title = lesson ? l.title : quiz ? m.prompt : m.score;
  const p = (text: string) => (
    <Text
      style={font(17)}
      accessibilityLabel={spoken(text, en)}
      accessibilityLanguage={language}
    >
      {text}
    </Text>
  );
  return (
    <View
      style={[
        s.panel,
        {
          backgroundColor: r.readable && !r.contrast ? "#fffcf0" : "white",
          borderColor: r.contrast ? "black" : "#dae4dc",
        },
      ]}
    >
      <Text style={[font(13), s.strong]}>
        {quiz
          ? t("SORU ", "QUESTION ") +
            (questionIndex + 1) +
            " / " +
            l.questions.length
          : t("DERS ", "LESSON ") + (index + 1)}
      </Text>
      <Text
        accessibilityRole="header"
        ref={header}
        accessible
        accessibilityLanguage={language}
        accessibilityLabel={spoken(title, en)}
        style={[font(23), s.strong]}
        accessibilityActions={[{ name: "read", label: readLabel }]}
        onAccessibilityAction={(e) => {
          if (e.nativeEvent.actionName === "read") read();
        }}
      >
        {title}
      </Text>
      <View style={s.line}>
        {b("listen", readLabel, read, sound.playing)}
        {b(
          "transcript",
          transcript
            ? t("Metni gizle", "Hide transcript")
            : t("Anlatım metni", "Transcript"),
          () => expand(!transcript),
          transcript,
        )}
      </View>
      {sound.playing && (
        <>
          {r.captions && (
            <Text
              testID="reader-caption"
              style={[font(17), s.caption]}
              accessibilityLanguage={language}
            >
              {sound.position + 1} / {lines.length}　{lines[sound.position]}
            </Text>
          )}
          <View style={s.line}>
            {b(
              "previous",
              t("Önceki cümle", "Previous sentence"),
              () => sound.play(sound.position - 1),
              false,
              !sound.position,
            )}
            {b(
              "next",
              t("Sonraki cümle", "Next sentence"),
              () => sound.play(sound.position + 1),
              false,
              sound.position === lines.length - 1,
            )}
          </View>
        </>
      )}
      {sound.failed &&
        p(
          t(
            "Ses açılamadı. Cihazındaki dil sesini kontrol et.",
            "Audio unavailable. Check your installed voices.",
          ),
        )}
      {transcript &&
        lines.map((line, i) => (
          <Text
            key={i}
            style={[font(16), i === sound.position && s.strong]}
            accessibilityLanguage={language}
          >
            {i + 1}. {line}
          </Text>
        ))}
      {lesson ? (
        <>
          {r.focus && p(t("Adım ", "Step ") + (m.step + 1) + " / 3")}
          {m.intro && p(l.intro)}
          {m.figure && (
            <View
              accessible
              accessibilityRole="image"
              accessibilityLanguage={language}
              accessibilityLabel={m.desc + " " + spoken(l.caption, en)}
              style={[
                s.figure,
                {
                  backgroundColor: r.contrast
                    ? "white"
                    : ["#ffedc5", "#eae4ff", "#d7f1e5"][index],
                },
              ]}
            >
              <View style={{ flexDirection: "row", gap: 3 }}>
                {Array.from({ length: l.parts }, (_, i) => (
                  <View
                    key={i}
                    style={[
                      s.part,
                      {
                        backgroundColor:
                          i < l.filled
                            ? r.contrast
                              ? "black"
                              : pine
                            : "white",
                      },
                    ]}
                  >
                    {i < l.filled && <View style={s.dot} />}
                  </View>
                ))}
              </View>
              <Text style={[font(21), s.strong, { textAlign: "center" }]}>
                {l.caption}
              </Text>
              {r.descriptions && p(m.desc)}
            </View>
          )}
          {m.example && p(l.example)}
          {m.example && answerKey}
          {m.step > 0 && b("back", t("Önceki adım", "Previous step"), m.back)}
          {!(m.example && answerKey) && b("advance", m.action, m.forward, true)}
        </>
      ) : quiz ? (
        <>
          {m.options.map((o, i) => {
            const right = choice !== undefined && i === m.correct,
              wrong = choice === i && !right;
            const label = "ABC"[i] + " " + o;
            return (
              <Pressable
                key={i}
                testID={"reader-option-" + i}
                accessibilityRole="button"
                accessibilityLanguage={language}
                accessibilityLabel={label}
                accessibilityHint={
                  right
                    ? t("Doğru", "Correct")
                    : wrong
                      ? t("Yanlış", "Incorrect")
                      : spoken(o, en)
                }
                accessibilityState={{
                  disabled: choice !== undefined,
                  selected: i === choice,
                }}
                disabled={choice !== undefined}
                onPress={() => answer(i)}
                style={[
                  s.button,
                  {
                    minHeight: r.targets ? 70 : 54,
                    borderWidth: right || wrong ? 3 : 1,
                    borderColor: color,
                    borderStyle: wrong ? "dashed" : "solid",
                    backgroundColor: right
                      ? r.contrast
                        ? "black"
                        : "#d7f1e5"
                      : wrong && !r.contrast
                        ? "#ffddcf"
                        : "white",
                  },
                ]}
              >
                <Text
                  style={[
                    font(18),
                    s.strong,
                    {
                      flexShrink: 1,
                      color: right && r.contrast ? "white" : color,
                    },
                  ]}
                >
                  {label}
                </Text>
                {right ? (
                  <Check color={r.contrast ? "white" : pine} />
                ) : wrong ? (
                  <X color={color} />
                ) : null}
              </Pressable>
            );
          })}
          {helper}
          {choice !== undefined && (
            <>
              <Text
                ref={feedback}
                accessible
                accessibilityLiveRegion="polite"
                accessibilityLanguage={language}
                style={font(17)}
                accessibilityLabel={spoken(m.answer + " " + m.why, en)}
              >
                {m.answer} {m.why}
              </Text>
              {b("advance", m.next, m.forward, true)}
            </>
          )}
        </>
      ) : (
        <>
          {p(m.advice)}
          {b("advance", t("İlerlemem", "My progress"), m.forward, true)}
          {b("retry", t("Tekrar çöz", "Try again"), retry)}
        </>
      )}
    </View>
  );
}
const s = StyleSheet.create({
  strong: { fontWeight: "800" },
  line: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  content: { padding: 18, gap: 12, paddingBottom: 48 },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 14,
    paddingRight: __DEV__ ? 64 : 14,
    alignItems: "center",
  },
  icon: {
    height: 44,
    width: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    borderWidth: 1,
    borderRadius: 13,
    paddingVertical: 10,
    paddingHorizontal: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    maxWidth: "100%",
  },
  unchecked: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: pine,
    borderRadius: 6,
  },
  panel: { padding: 16, borderWidth: 1, borderRadius: 21, gap: 15 },
  sample: { backgroundColor: "#f1f6ed", padding: 14, borderRadius: 12 },
  caption: {
    backgroundColor: "#102622",
    color: "white",
    borderRadius: 10,
    padding: 12,
  },
  figure: { padding: 12, gap: 12, borderRadius: 16 },
  part: {
    height: 50,
    flex: 1,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#142722",
    alignItems: "center",
    justifyContent: "center",
  },
  dot: { width: 7, height: 7, borderRadius: 5, backgroundColor: "white" },
});
