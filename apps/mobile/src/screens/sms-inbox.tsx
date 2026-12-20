import { Text } from "./type";
import { useState } from "react";
import {
  Alert,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { ArrowLeft, ArrowUp, MessageSquareText } from "lucide-react-native";
import {
  smsAnswer,
  smsTemplates,
  smsThread,
  type AccessEvent,
} from "@esitai/shared/src/access";
import { direct, inbox } from "../../modules/esit-sms/src/EsitSmsModule";
import type { StudentAccess } from "./access";
import { renk } from "./theme";

const pine = renk.pine,
  ink = renk.ink;
const time = (t: number) =>
  new Date(t).toLocaleString("tr-TR", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

/**
 * SMS questions as a messaging app: signed cards from the gateway on the left,
 * the student's texts on the right, ready-made messages and a reply box below.
 */
export function SmsInbox({
  m,
  back,
  large,
}: {
  m: StudentAccess;
  back: () => void;
  large: boolean;
}) {
  const [input, setInput] = useState("");
  const s = m.saved;
  const f = (n: number) => ({
    fontSize: n * (large ? 1.2 : 1),
    lineHeight: Math.ceil(n * (large ? 1.2 : 1) * 1.42),
  });
  const thread = smsThread(s);
  // Answered questions: the reply card links back to the question.
  const answered = (e: AccessEvent) =>
    s.events.some((r) => r.link === e.id) ||
    (s.sent ?? []).some(
      (x) => x.time > e.time && /^(Cevap: )?[A-D]$/.test(x.text),
    );
  // Texts straight from the app while listening; otherwise Messages opens filled in.
  const via = m.listening && inbox ? direct : undefined;
  async function say(text: string, plain = true, topic = m.topic) {
    if (!s.number) {
      Alert.alert(
        "SMS hattı bağlı değil",
        "Öğretmenin ya da yöneticin bu hesabı SMS hattına eklediğinde buradan yazışabilirsin.",
      );
      return;
    }
    Keyboard.dismiss();
    await m.sendText(text, via ?? m.composeVia, plain, topic);
  }
  return (
    <>
      <View style={c.head}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Geri"
          onPress={back}
          style={c.round}
        >
          <ArrowLeft size={20} color={pine} />
        </Pressable>
        <View style={c.avatar}>
          <MessageSquareText size={20} color="white" />
        </View>
        <View style={{ flex: 1 }}>
          <Text accessibilityRole="header" style={[f(18), c.bold]}>
            EşitAI SMS
          </Text>
          <Text style={[f(12), c.meta]}>
            {!s.number
              ? "Hat bağlı değil"
              : m.listening
                ? "Gelen sorular otomatik kaydediliyor"
                : "Otomatik alım kapalı"}
          </Text>
        </View>
      </View>
      {inbox && !!s.number && (
        <Pressable
          testID="sms-listen"
          accessibilityRole="switch"
          accessibilityState={{ checked: m.listening }}
          onPress={m.toggleListen}
          style={[c.listen, m.listening && c.listenOn]}
        >
          <Text
            style={[f(14), c.bold, { color: m.listening ? "white" : pine }]}
          >
            {m.listening
              ? "● SMS dinleniyor · kapatmak için dokun"
              : "SMS'leri dinle ve soruları kaydet"}
          </Text>
        </Pressable>
      )}
      {!!m.message && (
        <Text accessibilityLiveRegion="polite" style={[f(13), c.meta]}>
          {m.message}
        </Text>
      )}
      <View style={c.thread}>
        {!thread.length && (
          <View style={[c.bubble, c.in]}>
            <Text style={[f(15), { color: ink }]}>
              Merhaba! Aşağıdaki hazır mesajlardan birini seç. Gelen soruları
              burada çözebilir, cevabını tek dokunuşla gönderebilirsin.
            </Text>
          </View>
        )}
        {thread.map((item) =>
          item.side === "out" ? (
            <View key={"o" + item.sent.id} style={[c.bubble, c.out]}>
              <Text style={[f(15), { color: "white" }]}>{item.sent.text}</Text>
              <Text style={[f(11), c.stampOut]}>{time(item.time)}</Text>
            </View>
          ) : (
            <View key={"i" + item.event.id} style={[c.bubble, c.in]}>
              {item.event.kind === "quiz" && (
                <Text style={[f(12), c.tag]}>Soru</Text>
              )}
              {item.event.verdict && (
                <Text
                  style={[
                    f(12),
                    c.tag,
                    {
                      color: item.event.verdict === "dogru" ? pine : "#a4471b",
                    },
                  ]}
                >
                  {item.event.verdict === "dogru" ? "✓ Doğru" : "✗ Tekrar dene"}
                </Text>
              )}
              <Text selectable style={[f(15), { color: ink }]}>
                {item.event.text}
              </Text>
              {item.event.options && (
                <View style={{ gap: 6 }}>
                  {item.event.options.map((o, i) => {
                    const done = answered(item.event);
                    return (
                      <Pressable
                        key={i}
                        testID={"sms-answer-" + i}
                        accessibilityRole="button"
                        disabled={done || m.busy}
                        onPress={() => {
                          const a = smsAnswer(item.event, i);
                          void say(a.text, a.plain, item.event.topic);
                        }}
                        style={[
                          c.option,
                          (done || m.busy) && { opacity: 0.55 },
                        ]}
                      >
                        <Text style={[f(14), c.bold, { color: pine }]}>
                          {"ABCD"[i]}) {o}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              )}
              <Text style={[f(11), c.meta]}>{time(item.time)}</Text>
            </View>
          ),
        )}
      </View>
      <ScrollView
        horizontal
        keyboardShouldPersistTaps="handled"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}
      >
        {smsTemplates.map((t, i) => (
          <Pressable
            key={t}
            testID={"sms-template-" + i}
            accessibilityRole="button"
            disabled={m.busy}
            onPress={() => void say(t)}
            style={[c.chip, m.busy && { opacity: 0.55 }]}
          >
            <Text style={[f(13), c.bold, { color: pine }]}>{t}</Text>
          </Pressable>
        ))}
      </ScrollView>
      <View style={c.composer}>
        <TextInput
          testID="sms-input"
          style={[f(16), c.field]}
          multiline
          maxLength={160}
          accessibilityLabel="SMS yaz"
          placeholder="SMS yaz…"
          placeholderTextColor="#6b7f78"
          value={input}
          onChangeText={setInput}
        />
        <Pressable
          testID="sms-send"
          accessibilityRole="button"
          accessibilityLabel="SMS gönder"
          disabled={m.busy || !input.trim()}
          onPress={() => {
            void say(input);
            setInput("");
          }}
          style={[c.send, { opacity: m.busy || !input.trim() ? 0.45 : 1 }]}
        >
          <ArrowUp size={22} color="white" />
        </Pressable>
      </View>
      <Text style={[f(11), c.meta, { textAlign: "center" }]}>
        {via
          ? "Mesajlar uygulamadan doğrudan gönderilir. Operatör ücreti uygulanabilir."
          : "Gönderince Mesajlar açılır, gönder tuşuna sen basarsın. Ücret uygulanabilir."}
      </Text>
    </>
  );
}
const c = StyleSheet.create({
  head: { flexDirection: "row", alignItems: "center", gap: 10 },
  round: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#d7e4de",
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: pine,
    alignItems: "center",
    justifyContent: "center",
  },
  bold: { fontWeight: "800", color: ink },
  meta: { color: "#5b6f68" },
  listen: {
    minHeight: 46,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: pine,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  listenOn: { backgroundColor: pine },
  thread: { gap: 10, paddingVertical: 4 },
  bubble: { gap: 6, padding: 12, borderRadius: 18, maxWidth: "86%" },
  in: {
    alignSelf: "flex-start",
    backgroundColor: "#eef1ef",
    borderTopLeftRadius: 5,
  },
  out: {
    alignSelf: "flex-end",
    backgroundColor: pine,
    borderBottomRightRadius: 5,
  },
  stampOut: { color: "#cfe6dd", textAlign: "right" },
  tag: { fontWeight: "800", color: pine },
  option: {
    backgroundColor: "white",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#cfe0d8",
    paddingVertical: 9,
    paddingHorizontal: 12,
  },
  chip: {
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#cfe0d8",
    backgroundColor: "white",
    justifyContent: "center",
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
});
