import { Text } from "./type";
import { useEffect } from "react";
import {
  Alert,
  Keyboard,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { Evaluation } from "./evaluation";
import Storage from "expo-sqlite/kv-store";
import {
  ArrowUp,
  History,
  MessagesSquare,
  Sparkles,
} from "lucide-react-native";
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
    /** Opens the SMS questions conversation. */
    sms?: () => void;
    large: boolean;
    top: () => void;
    /** Scrolls to the newest message. */
    end?: () => void;
  },
) {
  const a = useAssistant(props, Storage, api);
  const { last, index, busy, coach } = a;
  // A new reply scrolls into view.
  useEffect(() => {
    if (last) setTimeout(() => props.end?.(), 80);
  }, [last?.time, last?.answer]);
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
    setTimeout(() => props.end?.(), 80);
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
  // The conversation on the open topic: earlier turns read-only, the last one live.
  const thread = a.turns.filter((t) => t.topic === a.topic).slice(-4);
  const chip = (
    label: string,
    id: string,
    press: () => void,
    selected = false,
    disabled = false,
  ) => (
    <Pressable
      key={id}
      testID={id}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled: busy || disabled }}
      disabled={busy || disabled}
      onPress={press}
      style={({ pressed }) => [
        c.chip,
        selected && c.chipOn,
        { opacity: busy || disabled ? 0.55 : pressed ? 0.75 : 1 },
      ]}
    >
      <Text style={[font(13), c.chipText, selected && { color: "white" }]}>
        {label}
      </Text>
    </Pressable>
  );
  const reply = (t: (typeof thread)[number], live: boolean, key: number) => (
    <View key={key} style={{ gap: 8 }}>
      <Text style={[font(15), c.mine]}>{t.prompt}</Text>
      <View style={c.aiRow}>
        <View style={c.avatar}>
          <Sparkles size={16} color="white" />
        </View>
        <View
          style={c.bubble}
          accessibilityLiveRegion={live ? "polite" : "none"}
        >
          <Text style={[font(12), c.meta]}>
            {sourceName(t) + " · " + levels[t.level]}
          </Text>
          <Text style={[font(16), { color: ink }]}>{t.text}</Text>
          {t.question && (
            <>
              <View style={c.answers}>
                {t.question[1].map((o, i) =>
                  live ? (
                    button(
                      o,
                      "answer-" + i,
                      () => a.answer(i),
                      t.answer === i,
                      t.answer !== undefined,
                    )
                  ) : (
                    <Text
                      key={i}
                      style={[
                        font(14),
                        c.pastAnswer,
                        t.answer === i && c.pastChosen,
                      ]}
                    >
                      {o}
                    </Text>
                  ),
                )}
              </View>
              {t.answer !== undefined && (
                <Text
                  testID={live ? "assistant-feedback" : undefined}
                  style={[font(15), { color: pine, fontWeight: "700" }]}
                >
                  {feedback(t)}
                </Text>
              )}
            </>
          )}
        </View>
      </View>
    </View>
  );
  return (
    <>
      <View style={c.head}>
        <View style={c.badge}>
          <Sparkles size={22} color="white" />
        </View>
        <View style={{ flex: 1 }}>
          <Text accessibilityRole="header" style={[c.title, font(20)]}>
            {a.history ? "Çalışma geçmişi" : "EşitAI Asistan"}
          </Text>
          <Text style={[font(13), c.meta]}>
            {a.history
              ? a.answered + " soruda " + a.correct + " doğru"
              : a.level + " · " + a.settings.minutes + " dk / gün"}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={a.history ? "Çalışmaya dön" : "Geçmiş"}
          testID="assistant-history"
          style={c.round}
          onPress={() => {
            a.setHistory(!a.history);
            props.top();
          }}
        >
          {a.history ? (
            <MessagesSquare size={20} color={pine} />
          ) : (
            <History size={20} color={pine} />
          )}
        </Pressable>
      </View>
      {!!a.error && (
        <Text accessibilityRole="alert" style={[font(15), c.error]}>
          {a.error}
        </Text>
      )}
      {a.history ? (
        <>
          <Text style={font(14)}>Bu cihazdaki son 30 konuşma</Text>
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
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={c.strip}
          >
            {topics.map((topic, i) =>
              chip(
                lessons[i].title,
                "assistant-" + topic,
                () => a.choose(topic),
                i === index,
              ),
            )}
          </ScrollView>
          <View style={c.tools}>
            {chip("Dersi aç", "assistant-lesson", () => props.study(index))}
            {chip(coach.label, "eval-open", () => {
              Keyboard.dismiss();
              coach.open();
            })}
            {coach.dueTopic &&
              coach.dueTopic !== a.topic &&
              chip(
                "Hatırlama zamanı · " +
                  lessons[topics.indexOf(coach.dueTopic)].title,
                "eval-due",
                coach.due,
              )}
            {props.sms && chip("SMS soruları", "assistant-sms", props.sms)}
            {chip("SMS ve telefon", "access-open", props.access)}
          </View>
          <View style={c.chat}>
            {!thread.length && (
              <View style={c.aiRow}>
                <View style={c.avatar}>
                  <Sparkles size={16} color="white" />
                </View>
                <View style={c.bubble}>
                  <Text style={[font(16), { color: ink }]}>
                    {props.prefs
                      ? "Merhaba! Birlikte çalışalım. Konuyu anlatabilir, sana soru sorabilir ya da bir çalışma planı hazırlayabilirim."
                      : "Merhaba! Bir konu seç ve ne yapmak istediğini yaz. Profilim bölümünde ilgi alanlarını seçersen örnekleri sana göre uyarlarım."}
                  </Text>
                </View>
              </View>
            )}
            {thread.map((t, i) => reply(t, t === last, i))}
            {busy && (
              <View style={c.aiRow} accessibilityLiveRegion="polite">
                <View style={c.avatar}>
                  <Sparkles size={16} color="white" />
                </View>
                <View style={[c.bubble, c.typing]}>
                  <Text style={[font(14), c.meta]}>Düşünüyor…</Text>
                </View>
              </View>
            )}
          </View>
          <ScrollView
            horizontal
            keyboardShouldPersistTaps="handled"
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={c.strip}
          >
            {Object.entries(actions).map(([id, label]) =>
              chip(label, "ask-" + id, () => send(label)),
            )}
          </ScrollView>
          <View style={c.composer}>
            <TextInput
              style={[font(16), c.field]}
              maxLength={240}
              multiline
              accessibilityLabel="Asistana yaz"
              editable={!busy}
              placeholder="Bir şey sor… örneğin, payda nedir?"
              placeholderTextColor="#6b7f78"
              value={a.input}
              onChangeText={a.setInput}
              onSubmitEditing={() => send()}
              submitBehavior="submit"
              returnKeyType="send"
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Gönder"
              disabled={busy || !a.input.trim()}
              onPress={() => send()}
              style={[c.send, { opacity: busy || !a.input.trim() ? 0.45 : 1 }]}
            >
              <ArrowUp size={22} color="white" />
            </Pressable>
          </View>
          <Text style={[font(11), c.note]}>
            Yapay zekâ yanılabilir; önemli bilgileri öğretmeninle doğrula.
          </Text>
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
  title: { fontWeight: "800", letterSpacing: -0.5, color: ink },
  meta: { color: "#5b6f68" },
  button: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#cdded5",
    borderRadius: 14,
    paddingHorizontal: 14,
    minHeight: 44,
    paddingVertical: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  label: { fontWeight: "700", color: pine, textAlign: "center" },
  head: { flexDirection: "row", alignItems: "center", gap: 12 },
  badge: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: pine,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: pine,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#d7e4de",
    alignItems: "center",
    justifyContent: "center",
  },
  error: {
    color: "#8a1c1c",
    backgroundColor: "#fdecec",
    padding: 10,
    borderRadius: 12,
  },
  strip: { gap: 8, paddingVertical: 2 },
  tools: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#cfe0d8",
    backgroundColor: "white",
    justifyContent: "center",
  },
  chipOn: { backgroundColor: pine, borderColor: pine },
  chipText: { color: pine, fontWeight: "700" },
  chat: { gap: 14, paddingVertical: 4 },
  aiRow: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: pine,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  bubble: {
    flex: 1,
    gap: 8,
    padding: 14,
    borderRadius: 20,
    borderTopLeftRadius: 6,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#e1ebe6",
  },
  typing: { flex: 0, alignSelf: "flex-start" },
  mine: {
    alignSelf: "flex-end",
    backgroundColor: pine,
    color: "white",
    borderRadius: 20,
    borderBottomRightRadius: 6,
    paddingVertical: 10,
    paddingHorizontal: 15,
    maxWidth: "85%",
    overflow: "hidden",
  },
  answers: { flexDirection: "row", flexWrap: "wrap", gap: 7 },
  pastAnswer: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#dbe6e1",
    color: "#5b6f68",
    overflow: "hidden",
  },
  pastChosen: { borderColor: pine, color: pine, fontWeight: "700" },
  card: {
    gap: 10,
    padding: 16,
    borderRadius: 18,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#e1ebe6",
  },
  composer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    padding: 6,
    paddingLeft: 16,
    backgroundColor: "white",
    borderWidth: 1.5,
    borderColor: "#b9cfc5",
    borderRadius: 26,
  },
  field: { flex: 1, color: ink, maxHeight: 120, paddingVertical: 9 },
  send: {
    backgroundColor: pine,
    borderRadius: 21,
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
  },
  note: { color: "#6b7f78", textAlign: "center" },
});
