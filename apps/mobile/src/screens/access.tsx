import { Text } from "./type";
import {
  inbox,
  direct,
  missed,
  shares,
} from "../../modules/esit-sms/src/EsitSmsModule";
import * as Clipboard from "expo-clipboard";
import { useEffect, useState, useRef } from "react";
import {
  AppState,
  PermissionsAndroid,
  Alert,
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import Storage from "expo-sqlite/kv-store";
import * as SMS from "expo-sms";
import * as Speech from "expo-speech";
import { randomUUID } from "expo-crypto";
import { topics } from "@esitai/shared/src/assistant";
import { lessons } from "@esitai/shared";
import {
  channels,
  modes,
  delays,
  delayLabel,
  planLabels,
  type Mode,
} from "@esitai/shared/src/access";
import { useAccess } from "@esitai/shared/src/use-access";
import { client } from "./account";
import { renk } from "./theme";

const device = {
  getItem: (k: string) => Storage.getItem(k),
  setItem: (k: string, v: string) => Storage.setItem(k, v),
  id: randomUUID,
  api:
    process.env.EXPO_PUBLIC_API_URL ??
    (__DEV__
      ? Platform.OS === "android"
        ? "http://10.0.2.2:8100"
        : "http://127.0.0.1:8100"
      : undefined),
  compose: async (number: string, text: string) => {
    if (!(await SMS.isAvailableAsync())) throw Error();
    return (await SMS.sendSMSAsync([number], text)).result;
  },
};
export function useStudentAccess(owner: string | null, active: boolean) {
  const m = useAccess(owner, active, client, device);
  const ingest = useRef(m.ingest);
  ingest.current = m.ingest;
  // SMS listening stays on across screens and restarts until the student turns it off.
  const [listening, setListening] = useState(false);
  const listenKey = "sms-listen-" + owner;
  useEffect(() => {
    if (!owner || !inbox) return;
    void Storage.getItem(listenKey).then(async (v) => {
      if (v !== "1") return;
      const ok = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.RECEIVE_SMS,
      );
      setListening(ok);
    });
  }, [owner, listenKey]);
  const number = m.saved.number;
  useEffect(() => {
    if (!inbox || !listening || !number) return;
    const sub = inbox.addListener("onCard", ({ body }) => ingest.current(body));
    try {
      if (!inbox.start(number)) setListening(false);
    } catch {
      setListening(false);
    }
    return () => sub.remove();
  }, [listening, number]);
  async function toggleListen() {
    if (!inbox) return;
    if (listening) {
      inbox.stop();
      setListening(false);
      void Storage.setItem(listenKey, "0");
      return;
    }
    const granted = await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.RECEIVE_SMS,
      PermissionsAndroid.PERMISSIONS.SEND_SMS,
    ]);
    if (granted[PermissionsAndroid.PERMISSIONS.RECEIVE_SMS] === "granted") {
      setListening(true);
      void Storage.setItem(listenKey, "1");
      // Cards that came before listening was on.
      if (number)
        void missed(number, Date.now() - 7 * 864e5)
          .then((cards) => cards?.length && ingest.current(cards.join("\n")))
          .catch(() => {});
    } else
      Alert.alert(
        "SMS izni verilmedi",
        "Gelen soruları Mesajlar'dan EşitAI'ye paylaşarak da ekleyebilirsin.",
      );
  }
  useEffect(() => {
    if (!m.ready) return;
    // Cards kept while the app was closed, and SMS text shared from Messages.
    const collect = () => {
      const kept = inbox?.takeStored() ?? [];
      const shared = shares?.sharedText();
      const text = [...kept, ...(shared?.includes("EAI1 ") ? [shared] : [])];
      if (text.length) ingest.current(text.join("\n"));
    };
    collect();
    const share = shares?.addListener("onShare", ({ text }) => {
      if (text.includes("EAI1 ")) ingest.current(text);
    });
    const sub = AppState.addEventListener("change", (v) => {
      if (v === "active") collect();
    });
    return () => {
      sub.remove();
      share?.remove();
    };
  }, [m.ready]);
  useEffect(() => {
    const sub = AppState.addEventListener("change", (v) => {
      if (v === "active" && (active || m.saved.pending.length)) void m.sync();
    });
    return () => sub.remove();
  }, [m.sync, m.saved.pending.length, active]);
  return { ...m, listening, toggleListen, composeVia: device.compose };
}
export type StudentAccess = ReturnType<typeof useStudentAccess>;
const pine = renk.pine,
  ink = renk.ink;
export function Access(props: {
  m: StudentAccess;
  back: () => void;
  large: boolean;
  spaced?: boolean;
  /** Opens the SMS conversation. */
  inbox: () => void;
}) {
  const { m, back, large, spaced } = props;
  const { saved: s, busy, call, listening } = m;
  const toggleReceiver = m.toggleListen;
  const openInbox = props.inbox;
  useEffect(
    () => () => {
      void Speech.stop().catch(() => {});
    },
    [],
  );
  const f = (n: number) => ({
    color: ink,
    fontSize: n * (large ? 1.2 : 1),
    lineHeight: Math.ceil(n * (large ? 1.2 : 1) * (spaced ? 1.9 : 1.42)),
  });
  const p = (text: string) => (
    <Text selectable style={f(15)}>
      {text}
    </Text>
  );
  const title = (text: string) => (
    <Text accessibilityRole="header" style={[f(19), c.bold]}>
      {text}
    </Text>
  );
  const b = (
    id: string,
    label: string,
    run: () => void,
    on?: boolean,
    disabled = false,
  ) => (
    <Pressable
      key={id}
      testID={id}
      accessibilityRole="button"
      accessibilityState={{ selected: on, disabled: disabled || busy }}
      disabled={disabled || busy}
      onPress={() => {
        Keyboard.dismiss();
        run();
      }}
      style={[
        c.button,
        on && { backgroundColor: pine },
        (disabled || busy) && { opacity: 0.6 },
      ]}
    >
      <Text
        style={[
          f(14),
          c.bold,
          { color: on ? "white" : pine, textAlign: "center" },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
  if (!m.ready) return p("Geçmiş yükleniyor…");
  return (
    <>
      <View style={c.row}>
        {b("access-back", "Asistana dön", back)}
        {b("access-sync", "Eşitle", () => m.sync(), false, s.mode !== "net")}
      </View>
      {title("Eğitim erişim asistanı")}
      {b("access-sms-inbox", "SMS soruları · yazışma ekranı", openInbox, true)}
      <View style={c.row}>
        {Object.entries(modes).map(([mode, label]) =>
          b(
            "access-" + mode,
            label,
            () => m.mode(mode as Mode),
            mode === s.mode,
          ),
        )}
      </View>
      <View style={c.card}>
        {title("Kısa dersler")}
        {p("Hazır içerik · Kesirler")}
        <View style={c.row}>
          {topics.map((t, i) =>
            b(
              "access-" + t,
              lessons[i].title,
              () => m.select(t),
              m.topic === t,
            ),
          )}
        </View>
        {p(
          s.mode === "net"
            ? "Bağlantı kesilirse mesajın cihazda bekler."
            : s.mode === "offline"
              ? "Sorular bu cihazda bekler. İnternet moduna döndüğünde eşitlenir."
              : "SMS ücretli olabilir. Kişisel bilgi yazma. Her gönderim için onayın gerekir.",
        )}
        <View style={c.row}>
          {["Konuyu anlat", "Soru sor", "Farklı anlat"].map((v, i) =>
            b("access-ask-" + i, v, () => m.send(v)),
          )}
        </View>
        <TextInput
          testID="access-input"
          accessibilityLabel="Kısa soru"
          style={[c.input, f(16)]}
          value={m.input}
          onChangeText={m.setInput}
          placeholder="Örn. Payda nedir?"
          placeholderTextColor="#60746b"
          maxLength={180}
        />
        {b(
          "access-send",
          s.mode === "sms"
            ? "Taslak hazırla"
            : s.mode === "offline"
              ? "Sıraya al"
              : "Gönder",
          () => m.send(),
          true,
          !m.input.trim(),
        )}
        {inbox && s.mode === "sms" && s.number && (
          <>
            {p(
              "Özel test sürümü. Açıkken geçit hattından gelen imzalı EşitAI kartları uygulama kapalıyken de saklanır ve açınca eklenir.",
            )}
            {b(
              "access-inbox",
              listening ? "Otomatik alımı kapat" : "Otomatik alımı aç",
              toggleReceiver,
              listening,
            )}
            {b("access-missed", "Kaçırılan kartları al", async () => {
              const cards = await missed(s.number!).catch(() => null);
              if (cards === null)
                Alert.alert(
                  "SMS okunamadı",
                  "İzin verilmedi. Kartı Mesajlar’dan paylaşabilir ya da yapıştırabilirsin.",
                );
              else if (!cards.length) Alert.alert("Kart bulunamadı");
              else m.ingest(cards.join("\n"));
            })}
          </>
        )}
        {s.mode === "sms" && s.draft && (
          <View style={c.notice}>
            {p("Tahmini " + m.parts + " SMS · Operatör ücreti uygulanabilir")}
            {p(m.text)}
            {s.number
              ? b("access-compose", "Onayla ve Mesajlar’da aç", m.compose, true)
              : p(
                  "Doğrulanmış bir geçit hattı bağlı değil. Taslak gönderilmedi.",
                )}
            {inbox &&
              listening &&
              s.number &&
              b("access-direct", "Doğrudan SMS gönder", () =>
                Alert.alert(
                  "SMS ücretli olabilir",
                  m.parts + " parça SMS kayıtlı geçit hattına gönderilsin mi?",
                  [
                    { text: "Vazgeç", style: "cancel" },
                    { text: "Gönder", onPress: () => m.openSms(direct) },
                  ],
                ),
              )}
            {b("access-discard", "Taslağı sil", m.discard)}
          </View>
        )}
        {!!m.message && (
          <Text
            accessibilityLiveRegion="polite"
            style={[f(14), { color: pine }]}
          >
            {m.message}
          </Text>
        )}
        {!!m.problem && p(m.problem)}
        {s.pending.map((v) => (
          <Text key={v.id} style={f(14)}>
            Bekliyor · {v.text}
          </Text>
        ))}
        {s.waiting.map((v) => (
          <Text key={v.id} style={f(14)}>
            Teslim doğrulanmadı · {v.text}
          </Text>
        ))}
      </View>
      <View style={c.card}>
        {title("SMS kartı")}
        {p(
          "Gelen EAI1 mesajlarını imzasıyla yapıştır ya da Mesajlar’dan EşitAI’ye paylaş. Birden çok kart aynı anda eklenebilir.",
        )}
        {m.summary.answered > 0 &&
          p(
            "SMS ile " +
              m.summary.answered +
              " soru çözdün, " +
              m.summary.firstTry +
              " tanesini ilk denemede bildin. Sonuçlar ilerlemene eklenir.",
          )}
        <TextInput
          multiline
          accessibilityLabel="SMS yanıtı"
          testID="access-paste"
          style={[c.input, f(14), { minHeight: 75, maxHeight: 145 }]}
          placeholder="EAI1 …"
          placeholderTextColor="#60746b"
          value={m.paste}
          onChangeText={m.setPaste}
          maxLength={8000}
        />
        <View style={c.row}>
          {b(
            "access-import",
            "SMS’i doğrula",
            () => m.ingest(),
            false,
            !m.paste,
          )}
          {b("access-clipboard", "Panodan yapıştır", async () => {
            const text = await Clipboard.getStringAsync().catch(() => "");
            if (text.includes("EAI1 ")) m.ingest(text.slice(0, 8000));
            else Alert.alert("Panoda EşitAI SMS kartı yok");
          })}
          {s.mode === "net" && b("access-demo", "SMS provası", m.demo)}
          {!!s.fragment && b("access-fragment", "Eksik parçayı sil", m.discard)}
        </View>
      </View>
      <View style={c.card}>
        {title("Telefon provası")}
        {p("Gerçek arama yapılmaz. Seçtiğin konuyu tuşlarla çalış.")}
        {call && (
          <>
            <View style={c.notice}>{p(call.text)}</View>
            {b("access-listen", "Sesli dinle", () => {
              void Speech.stop().then(() =>
                Speech.speak(call.text, { language: "tr-TR" }),
              );
            })}
          </>
        )}
        {s.mode !== "net" ? (
          p("Prova için İnternet modunu aç.")
        ) : !call || call.done ? (
          b("access-call", "Provayı başlat", () => m.phone())
        ) : (
          <View style={c.row}>
            {["1", "2", "3", "4", "9", "Bitir"].map((v) =>
              b("dial-" + v, v, () => {
                void Speech.stop();
                m.phone(v);
              }),
            )}
          </View>
        )}
      </View>
      <View style={c.card}>
        {title("Planlı hatırlatmalar")}
        {!s.allowed.length ? (
          p(
            "Canlı gönderim kapalı. Doğrulanmış hat ve öğrenci ile veli onayı gerekir.",
          )
        ) : (
          <>
            {p(
              "Seçili konu için tek seferlik hatırlatma. Ücret uygulanabilir.",
            )}
            <View style={c.row}>
              {delays.map((n) =>
                b(
                  "delay-" + n,
                  delayLabel(n) + " sonra",
                  () => m.setDelay(n),
                  m.delay === n,
                ),
              )}
            </View>
            {["Öğrenci onayı", "Veli onayı"].map((label, i) =>
              b(
                "consent-" + i,
                (m.consents[i] ? "☑ " : "☐ ") + label,
                () => m.toggle(i),
                m.consents[i],
              ),
            )}
            {s.allowed.map((k) => (
              <View key={k} style={c.row}>
                {b(
                  "plan-" + k,
                  k === "sms" ? "SMS sorusu planla" : "Arama planla",
                  () => m.plan(k),
                  false,
                  s.mode !== "net" || !m.consents.every(Boolean),
                )}
                {b(
                  "stop-" + k,
                  k === "sms" ? "SMS’leri durdur" : "Aramaları durdur",
                  () => m.plan(k, true),
                  false,
                  s.mode !== "net",
                )}
              </View>
            ))}
          </>
        )}
        {s.plans.map((plan, i) => (
          <Text key={i} style={f(14)}>
            {plan.kind === "sms" ? "SMS" : "Arama"} ·{" "}
            {new Date(plan.due * 1000).toLocaleString("tr-TR")} ·{" "}
            {planLabels[plan.state]}
          </Text>
        ))}
      </View>
      {title("Ortak geçmiş")}
      {!m.rows.length &&
        p("İnternet, SMS ve telefon çalışmaların burada görünecek.")}
      {m.rows.map((r) => {
        const reply = m.answerFor(r.id);
        return (
          <View key={r.id} style={c.card}>
            <Text style={[f(13), { color: pine }]}>
              {channels[r.channel]} · {lessons[topics.indexOf(r.topic)].title} ·{" "}
              {new Date(r.time).toLocaleString("tr-TR")}
            </Text>
            {p(r.text)}
            {r.options && (
              <View style={c.row}>
                {r.options.map((o, i) =>
                  b(
                    "access-answer-" + i,
                    "ABC"[i] + " · " + o,
                    () => m.send("yanit " + r.id + " " + "ABC"[i], r.topic),
                    reply?.choice === i,
                    !!reply || m.waitingFor(r.id),
                  ),
                )}
              </View>
            )}
            {reply && <Text style={[f(15), c.bold]}>{reply.text}</Text>}
          </View>
        );
      })}
    </>
  );
}
const c = StyleSheet.create({
  row: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 7 },
  card: {
    borderColor: "#dce6dd",
    borderWidth: 1,
    backgroundColor: "white",
    borderRadius: 18,
    padding: 16,
    gap: 12,
  },
  button: {
    backgroundColor: "#e4f2e9",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 10,
    alignItems: "center",
    minHeight: 44,
    justifyContent: "center",
    flexGrow: 1,
  },
  bold: { fontWeight: "800", letterSpacing: -0.35 },
  input: {
    borderColor: "#abc4b5",
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  notice: { backgroundColor: "#fff1cf", padding: 12, borderRadius: 12, gap: 8 },
});
