import { Text } from "./type";
import { BannerFill } from "./surface";
import { useEffect, useState } from "react";
import {
  AppState,
  Keyboard,
  Pressable,
  Share,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import Storage from "expo-sqlite/kv-store";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Plus,
  RefreshCw,
  Share2,
  Users,
} from "lucide-react-native";
import {
  displayCode,
  useClassrooms,
  type ClassCache,
} from "@esitai/shared/src/classrooms";
import { helpLabels } from "@esitai/shared/src/use-quiz-help";
import type { Profile } from "@esitai/shared/src/account";
import { Booklets } from "./booklets";
import { SharedPlans } from "./learner";
import { client } from "./account";
import { renk } from "./theme";

const cache: ClassCache = {
  async read(key) {
    const value = await Storage.getItem(key);
    return value ? JSON.parse(value) : undefined;
  },
  async write(key, rooms) {
    await Storage.setItem(key, JSON.stringify(rooms));
  },
};
const pine = renk.pine,
  ink = renk.ink;
export function Classrooms({
  profile,
  large,
}: {
  profile: Profile;
  large: boolean;
}) {
  const m = useClassrooms(client, profile, cache);
  const [shareError, setShareError] = useState(false);
  const size = (n: number) => ({ fontSize: n * (large ? 1.2 : 1) });
  const submit = () => {
    Keyboard.dismiss();
    void m.submit();
  };
  useEffect(() => {
    const listener = AppState.addEventListener("change", (state) => {
      if (state === "active") void m.refresh();
    });
    return () => listener.remove();
  }, [m.refresh]);
  return (
    <>
      <View style={[s.hero, { overflow: "hidden" }]}>
        <BannerFill />
        <Text style={[s.tag, size(12)]}>
          {m.teacher ? "ÖĞRETMEN" : "ÖĞRENCİ"}
        </Text>
        <Text
          accessibilityRole="header"
          style={[s.bold, size(26), { color: "white" }]}
        >
          {m.title}
        </Text>
        <Text style={[size(15), { color: "#e1f0e9" }]}>{m.description}</Text>
        <Text style={[s.bold, size(14), { color: "white", marginTop: 6 }]}>
          {m.label}
        </Text>
        <TextInput
          testID="classInput"
          accessibilityLabel={m.label}
          style={[s.input, size(16)]}
          placeholder={m.placeholder}
          placeholderTextColor="#5a7067"
          editable={!m.busy}
          onSubmitEditing={submit}
          returnKeyType="done"
          autoCorrect={false}
          autoCapitalize={m.teacher ? "words" : "characters"}
          maxLength={m.teacher ? 64 : 24}
          value={m.input}
          onChangeText={m.setInput}
        />
        <Pressable
          accessibilityRole="button"
          testID="classSubmit"
          disabled={m.busy}
          onPress={submit}
          style={[s.row, s.primary]}
        >
          {m.teacher ? (
            <Plus size={20} color={ink} />
          ) : (
            <ArrowRight size={20} color={ink} />
          )}
          <Text style={[s.bold, size(16)]}>{m.busy ? "Bekle…" : m.title}</Text>
        </Pressable>
      </View>
      {m.notice && (
        <Text
          accessibilityLiveRegion="polite"
          style={[s.bold, size(15), { color: pine }]}
        >
          {m.notice}
        </Text>
      )}
      {m.error && (
        <Text
          accessibilityRole="alert"
          style={[size(15), { color: "#963311" }]}
        >
          {m.error}
        </Text>
      )}
      <View
        style={[s.row, { justifyContent: "space-between", flexWrap: "wrap" }]}
      >
        <Text accessibilityRole="header" style={[s.bold, size(21)]}>
          Sınıflarım
        </Text>
        <Pressable
          accessibilityRole="button"
          disabled={m.busy}
          onPress={m.refresh}
          style={[s.row, { paddingVertical: 12, minHeight: 44 }]}
        >
          <RefreshCw size={17} color={pine} />
          <Text style={[s.link, size(14)]}>Yenile</Text>
        </Pressable>
      </View>
      {m.offline && <Text style={size(15)}>{m.stale}</Text>}
      {shareError && (
        <Text style={size(15)}>
          Paylaşım açılamadı. Kodu basılı tutarak kopyalayabilirsin.
        </Text>
      )}
      {m.loading ? (
        <Text>Sınıflar yükleniyor…</Text>
      ) : !m.rooms.length && !m.offline ? (
        <View style={[s.card, { alignItems: "center", paddingVertical: 32 }]}>
          <Users color={pine} />
          <Text style={size(15)}>
            {m.teacher
              ? "Henüz sınıf oluşturmadın."
              : "Henüz bir sınıfa katılmadın."}
          </Text>
        </View>
      ) : null}
      {m.rooms.map((room) => {
        const expanded = m.expanded === room.id;
        return (
          <View
            key={room.id}
            style={[s.card, m.highlight === room.id && { borderColor: pine }]}
          >
            <View style={s.row}>
              <View style={s.badge}>
                <GraduationCap color={pine} size={21} />
              </View>
              <Text style={[s.bold, size(18), { flex: 1 }]}>{room.name}</Text>
            </View>
            {room.teacher && (
              <Text style={[size(15), { color: ink }]}>
                Öğretmen · {room.teacher}
              </Text>
            )}
            {room.code && (
              <View style={[s.row, s.panel]}>
                <View>
                  <Text style={size(13)}>Sınıf kodu</Text>
                  <Text
                    testID="classCode"
                    style={[s.bold, size(19), { letterSpacing: 1 }]}
                    selectable
                  >
                    {displayCode(room.code)}
                  </Text>
                </View>
                <Pressable
                  style={[s.row, { paddingVertical: 12, minHeight: 44 }]}
                  accessibilityRole="button"
                  onPress={async () => {
                    setShareError(false);
                    try {
                      await Share.share({
                        message:
                          room.name +
                          " · EşitAI sınıf kodu: " +
                          displayCode(room.code!),
                      });
                    } catch {
                      setShareError(true);
                    }
                  }}
                >
                  <Share2 size={17} color={pine} />
                  <Text style={[s.link, size(14)]}>Paylaş</Text>
                </Pressable>
              </View>
            )}
            {room.members && (
              <>
                <Pressable
                  style={[s.row, { minHeight: 44 }]}
                  accessibilityRole="button"
                  accessibilityState={{ expanded }}
                  testID="classMembers"
                  onPress={() => m.setExpanded(expanded ? "" : room.id)}
                >
                  <Users color={pine} size={19} />
                  <Text style={[s.link, size(15), { flex: 1 }]}>
                    {room.members.length} öğrenci
                  </Text>
                  {expanded ? (
                    <ChevronUp color={pine} />
                  ) : (
                    <ChevronDown color={pine} />
                  )}
                </Pressable>
                {expanded &&
                  (room.members.length ? (
                    room.members.map((name, i) => (
                      <Text style={[s.member, size(15)]} key={i}>
                        {name}
                      </Text>
                    ))
                  ) : (
                    <Text>Henüz katılan öğrenci yok.</Text>
                  ))}
              </>
            )}
            {m.teacher && room.help && (
              <View style={[s.panel, { gap: 6 }]}>
                <Text style={[s.bold, size(15)]}>
                  Testlerde yapay zekâ yardımı
                </Text>
                {(["yok", "ipucu", "cevap"] as const).map((k) => (
                  <Pressable
                    key={k}
                    testID={"quizHelp-" + k}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: room.help === k }}
                    style={{ minHeight: 40, justifyContent: "center" }}
                    onPress={() => m.setHelp(room.id, k, room.hints ?? 2)}
                  >
                    <Text
                      style={[
                        size(14),
                        room.help === k ? s.bold : { color: ink },
                      ]}
                    >
                      {(room.help === k ? "● " : "○ ") + helpLabels[k]}
                    </Text>
                  </Pressable>
                ))}
                {room.help !== "yok" && (
                  <View style={s.row}>
                    <Text style={[size(14), { flex: 1 }]}>
                      Soru başına ipucu
                    </Text>
                    {[1, 2, 3].map((n) => (
                      <Pressable
                        key={n}
                        testID={"quizHints-" + n}
                        accessibilityRole="radio"
                        accessibilityLabel={n + " ipucu"}
                        accessibilityState={{ checked: room.hints === n }}
                        style={{
                          minWidth: 40,
                          minHeight: 40,
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                        onPress={() => m.setHelp(room.id, room.help!, n)}
                      >
                        <Text
                          style={[
                            size(16),
                            room.hints === n ? s.bold : { color: ink },
                          ]}
                        >
                          {n}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                )}
              </View>
            )}
            {m.teacher && (
              <Booklets owner={profile.id} room={room.id} large={large} />
            )}
            {m.teacher && expanded && (
              <SharedPlans profile={profile} room={room.id} large={large} />
            )}
          </View>
        );
      })}
    </>
  );
}
const s = StyleSheet.create({
  hero: { backgroundColor: "#075645", borderRadius: 23, padding: 21, gap: 11 },
  tag: { fontWeight: "800", letterSpacing: 1.5, color: "#b0ebce" },
  bold: { color: ink, fontWeight: "800" },
  link: { color: pine, fontWeight: "700" },
  row: { flexDirection: "row", alignItems: "center", gap: 9 },
  input: {
    color: ink,
    backgroundColor: "white",
    borderRadius: 13,
    paddingHorizontal: 15,
    minHeight: 50,
  },
  primary: {
    backgroundColor: "#ffcb5a",
    padding: 15,
    borderRadius: 14,
    justifyContent: "center",
  },
  card: {
    backgroundColor: "white",
    borderColor: "#dde6df",
    borderWidth: 1,
    borderRadius: 20,
    padding: 18,
    gap: 12,
  },
  badge: { padding: 10, borderRadius: 12, backgroundColor: "#e1f2eb" },
  panel: {
    padding: 14,
    borderRadius: 13,
    backgroundColor: "#f4f6f1",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
  member: {
    color: ink,
    borderTopWidth: 1,
    borderColor: "#e1e5de",
    paddingTop: 11,
  },
});
