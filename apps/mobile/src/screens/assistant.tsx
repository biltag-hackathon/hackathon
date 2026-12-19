import { Text } from "./type";
import {
  Alert,
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { Evaluation } from "./evaluation";
import Storage from "expo-sqlite/kv-store";
import { History, MessagesSquare, Send } from "lucide-react-native";
import { lessons } from "@esitai/shared";
import { actions, levels, topics } from "@esitai/shared/src/assistant";
import {
  useAssistant,
  feedback,
  sourceName,
  type AssistantProps,
} from "@esitai/shared/src/use-assistant";
import { renk } from "./theme";

const pine = renk.pine,
  ink = renk.ink;
const api =
  process.env.EXPO_PUBLIC_API_URL ??
  (__DEV__
    ? Platform.OS === "android"
      ? "http://10.0.2.2:8100"
      : "http://127.0.0.1:8100"
    : undefined);

export function Assistant(
  props: AssistantProps & {
    access: () => void;
    large: boolean;
    top: () => void;
  },
) {
  const a = useAssistant(props, Storage, api);
  const { last, index, busy, coach } = a;
  const font = (size: number) => ({
    fontSize: size * (props.large ? 1.2 : 1),
    lineHeight: Math.ceil(
      size *
        (props.large ? 1.2 : 1) *
        (a.settings.reading.includes("spacing") ? 1.95 : 1.45),
    ),
  });
  function send(label?: string) {
    Keyboard.dismiss();
    a.send(label);
    props.top();
  }
  const button = (
    label: string,
    id: string,
    press: () => void,
    selected?: boolean,
    disabled = false,
    compact = false,
  ) => (
    <Pressable
      key={id}
      testID={id}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled: busy || disabled }}
      disabled={busy || disabled}
      onPress={press}
      style={[
        c.button,
        compact && { flex: 1, paddingHorizontal: 4 },
        selected && { backgroundColor: pine },
      ]}
    >
      <Text
        style={[
          font(compact ? 12 : 14),
          c.label,
          selected && { color: "white" },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
  if (coach.evaluating && coach.review)
    return (
      <Evaluation
        coach={coach}
        busy={busy}
        error={a.error}
        font={font}
        top={props.top}
      />
    );
  if (!a.ready) return <Text style={font(16)}>Asistan hazırlanıyor…</Text>;
  return (
    <>
      <View style={c.row}>
        <Text accessibilityRole="header" style={[c.title, font(23)]}>
          {a.history ? "Çalışma geçmişi" : "Eğitim asistanım"}
        </Text>
        <Pressable
          accessibilityRole="button"
          testID="assistant-history"
          style={c.link}
          onPress={() => {
            a.setHistory(!a.history);
            props.top();
          }}
        >
          <History size={17} color={pine} />
          <Text style={[c.label, font(14)]}>
            {a.history ? "Çalışmaya dön" : "Geçmiş"}
          </Text>
        </Pressable>
      </View>
      {!a.history && button("SMS ve telefon", "access-open", props.access)}
      {!!a.error && (
        <Text accessibilityRole="alert" style={font(15)}>
          {a.error}
        </Text>
      )}
      {a.history ? (
        <>
          <Text style={font(14)}>
            Bu cihazdaki son 30 konuşma · {a.answered} soruda {a.correct} doğru
          </Text>
          {!a.turns.length && !coach.summary.length ? (
            <Text style={font(16)}>Henüz bir çalışma yok.</Text>
          ) : (
            button("Geçmişi sil", "assistant-clear", () =>
              Alert.alert(
                "Geçmişi sil",
                "Bu cihazdaki asistan geçmişin ve tüm öğrenme kontrollerin silinsin mi?",
                [
                  { text: "Vazgeç", style: "cancel" },
                  {
                    text: "Sil",
                    style: "destructive",
                    onPress: () => {
                      a.clear();
                      props.top();
                    },
                  },
                ],
              ),
            )
          )}
          {coach.summary.map((entry, i) => (
            <View key={i} style={c.card}>
              <Text style={[font(13), { color: pine }]}>
                Öğrenme kontrolü ·{" "}
                {new Date(entry.time).toLocaleString("tr-TR")}
              </Text>
              <Text style={font(15)}>{entry.text}</Text>
            </View>
          ))}
          {[...a.turns].reverse().map((t, i) => (
            <View key={i} style={c.card}>
              <Text style={[font(13), { color: pine }]}>
                {lessons[topics.indexOf(t.topic)].title} · {levels[t.level]} ·{" "}
                {new Date(t.time).toLocaleString("tr-TR")}
              </Text>
              <Text style={[c.title, font(16)]}>{t.prompt}</Text>
              <Text style={font(16)}>{t.text}</Text>
              {t.question && (
                <Text style={font(16)}>
                  {t.answer === undefined
                    ? "Yanıtlanmadı"
                    : "Cevabın " +
                      t.question[1][t.answer] +
                      " · " +
                      feedback(t)}
                </Text>
              )}
            </View>
          ))}
        </>
      ) : (
        <>
          <View style={c.row}>
            {topics.map((topic, i) =>
              button(
                lessons[i].title,
                "assistant-" + topic,
                () => a.choose(topic),
                i === index,
                false,
                true,
              ),
            )}
          </View>
          <View style={c.row}>
            <Text style={[font(14), { color: pine }]}>
              {a.level} · {a.settings.minutes} dk / gün
            </Text>
            <Pressable
              accessibilityRole="button"
              style={c.link}
              onPress={() => props.study(index)}
            >
              <Text style={[c.label, font(14)]}>Dersi aç →</Text>
            </Pressable>
          </View>
          {button(
            coach.label,
            "eval-open",
            () => {
              Keyboard.dismiss();
              coach.open();
            },
            true,
          )}
          {coach.dueTopic &&
            coach.dueTopic !== a.topic &&
            button(
              "Hatırlama zamanı · " +
                lessons[topics.indexOf(coach.dueTopic)].title,
              "eval-due",
              coach.due,
            )}
          {last && <Text style={[font(15), c.prompt]}>{last.prompt}</Text>}
          <View style={c.card} accessibilityLiveRegion="polite">
            <View style={[c.row, { justifyContent: "flex-start" }]}>
              <MessagesSquare color={pine} size={19} />
              <Text style={[font(13), { fontWeight: "700", color: pine }]}>
                {last
                  ? sourceName(last) + " · " + levels[last.level]
                  : "Hazır içerik · 3 konu"}
              </Text>
            </View>
            <Text style={[font(16), { color: ink }]}>
              {last?.text ??
                (props.prefs
                  ? "Birlikte çalışalım. Profiline göre bir örnek seçebilir, sana soru sorabilir veya bir çalışma planı hazırlayabilirim."
                  : "Bir konu seç ve ne yapmak istediğini yaz. Profilim bölümünde ilgi alanlarını seçersen örnekleri sana göre uyarlayabilirim.")}
            </Text>
            {last?.question && (
              <>
                <View style={[c.row, { justifyContent: "flex-start" }]}>
                  {last.question[1].map((o, i) =>
                    button(
                      o,
                      "answer-" + i,
                      () => a.answer(i),
                      last.answer === i,
                      last.answer !== undefined,
                    ),
                  )}
                </View>
                {last.answer !== undefined && (
                  <Text
                    testID="assistant-feedback"
                    style={[font(16), { color: pine }]}
                  >
                    {feedback(last)}
                  </Text>
                )}
              </>
            )}
          </View>
          <View style={[c.row, { justifyContent: "flex-start" }]}>
            {Object.entries(actions).map(([id, label]) =>
              button(label, "ask-" + id, () => send(label)),
            )}
          </View>
          <View style={c.input}>
            <TextInput
              style={[font(16), { flex: 1, color: ink }]}
              maxLength={240}
              accessibilityLabel="Asistana yaz"
              editable={!busy}
              placeholder="Örneğin, payda nedir?"
              placeholderTextColor="#526960"
              value={a.input}
              onChangeText={a.setInput}
              onSubmitEditing={() => send()}
              returnKeyType="send"
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Gönder"
              disabled={busy || !a.input.trim()}
              onPress={() => send()}
              style={[c.send, { opacity: busy || !a.input.trim() ? 0.6 : 1 }]}
            >
              <Send size={21} color={ink} />
            </Pressable>
          </View>
        </>
      )}
    </>
  );
}
const c = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 7,
  },
  link: { flexDirection: "row", gap: 6, alignItems: "center", minHeight: 44 },
  title: { fontWeight: "800", letterSpacing: -0.6, color: ink },
  button: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#cdded5",
    borderRadius: 12,
    paddingHorizontal: 12,
    minHeight: 44,
    paddingVertical: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  label: { fontWeight: "700", color: pine, textAlign: "center" },
  card: {
    gap: 10,
    padding: 16,
    borderRadius: 18,
    borderTopLeftRadius: 4,
    backgroundColor: "#e8f3ea",
  },
  prompt: {
    alignSelf: "flex-end",
    backgroundColor: "#075645",
    color: "white",
    borderRadius: 17,
    borderBottomRightRadius: 4,
    paddingVertical: 10,
    paddingHorizontal: 15,
    maxWidth: "90%",
  },
  input: {
    flexDirection: "row",
    alignItems: "center",
    padding: 6,
    paddingLeft: 14,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#a9bdb2",
    borderRadius: 15,
  },
  send: {
    backgroundColor: "#ffcb5a",
    borderRadius: 10,
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
});
