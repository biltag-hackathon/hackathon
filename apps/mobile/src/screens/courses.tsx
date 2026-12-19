import { Text } from "./type";
import { useEffect } from "react";
import {
  AppState,
  BackHandler,
  Keyboard,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import Storage from "expo-sqlite/kv-store";
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronRight,
  Plus,
  RefreshCw,
  Trash2,
} from "lucide-react-native";
import { useCourses, type CourseCache } from "@esitai/shared/src/courses";
import type { Profile } from "@esitai/shared/src/account";
import type { Personalization } from "@esitai/shared/src/use-materials";
import { SourceEditor, MaterialReader } from "./materials";
import { client } from "./account";
import { renk } from "./theme";

const cache: CourseCache = {
  async read(key) {
    const value = await Storage.getItem(key);
    return value ? JSON.parse(value) : undefined;
  },
  async write(key, value) {
    await Storage.setItem(key, JSON.stringify(value));
  },
};
const pine = renk.pine,
  ink = renk.ink;
type Props = Personalization & {
  children: React.ReactNode;
  large: boolean;
  spaced?: boolean;
  scrollTop: () => void;
  visitClasses: () => void;
  visitPanel: () => void;
};
export function Courses(props: Props & { profile: Profile | null }) {
  if (!props.profile) return <>{props.children}</>;
  return (
    <Library
      profile={props.profile}
      prefs={props.prefs}
      scores={props.scores}
      large={props.large}
      spaced={props.spaced}
      scrollTop={props.scrollTop}
      visitClasses={props.visitClasses}
      visitPanel={props.visitPanel}
    >
      {props.children}
    </Library>
  );
}
function Library({
  profile,
  prefs,
  scores,
  children,
  large,
  spaced,
  scrollTop,
  visitClasses,
  visitPanel,
}: Props & { profile: Profile }) {
  const m = useCourses(client, profile, cache);
  const { mode, active } = m;
  const size = (n: number) => ({ fontSize: n * (large ? 1.2 : 1) });
  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") void m.refresh();
    });
    return () => sub.remove();
  }, [m.refresh]);
  useEffect(() => {
    if (mode === "list") return;
    const back = BackHandler.addEventListener("hardwareBackPress", () => {
      if (!m.busy) m.navigate("list");
      return true;
    });
    return () => back.remove();
  }, [mode, m.busy, m.navigate]);
  function move(next: typeof mode, id?: string) {
    Keyboard.dismiss();
    m.navigate(next, id);
    scrollTop();
  }
  const action = (
    id: string,
    title: string,
    onPress: () => void,
    secondary = false,
  ) => (
    <Pressable
      disabled={m.busy}
      testID={id}
      accessibilityRole="button"
      style={[s.action, secondary && { backgroundColor: "#e5f3eb" }]}
      onPress={onPress}
    >
      <Text
        style={[
          s.bold,
          size(15),
          { color: secondary ? pine : "white", textAlign: "center" },
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
  const heading = (text: string) => (
    <Text
      accessibilityRole="header"
      style={[s.bold, size(19), { flexShrink: 1 }]}
    >
      {text}
    </Text>
  );
  const hint = (text: string) => <Text style={[s.hint, size(14)]}>{text}</Text>;
  const emptyStudent =
    mode === "list" &&
    !m.teacher &&
    !m.courses.length &&
    m.status !== "loading" &&
    !m.notice &&
    m.status !== "offline";
  return (
    <>
      {emptyStudent && children}
      {m.teacher && mode === "list" && (
        <View
          style={{
            backgroundColor: "#12384b",
            borderRadius: 21,
            padding: 18,
            gap: 12,
          }}
        >
          <Text
            accessibilityRole="header"
            style={[s.bold, size(21), { color: "white" }]}
          >
            Sınıf çalışma alanı
          </Text>
          <Text style={[size(15), { color: "#ceefef" }]}>
            {m.status === "loading"
              ? "Derslerin hazırlanıyor…"
              : m.roomCount
                ? m.roomCount +
                  " sınıf · " +
                  m.courses.length +
                  " ders · " +
                  m.assignedCount +
                  " ders paylaşıldı"
                : "Sınıfını oluşturup katılım kodunu öğrencilerinle paylaş."}
          </Text>
          <View style={[s.row, { flexWrap: "wrap" }]}>
            {action(
              "manage-classes",
              m.roomCount ? "Sınıfları yönet" : "İlk sınıfını oluştur",
              visitClasses,
              true,
            )}
            {action("manage-panel", "Panele git", visitPanel, true)}
          </View>
        </View>
      )}
      <View style={s.shelf}>
        <View style={[s.row, { justifyContent: "space-between" }]}>
          {mode === "list" ? (
            heading(m.heading)
          ) : (
            <Pressable
              accessibilityRole="button"
              disabled={m.busy}
              style={[s.row, { minHeight: 44, flexShrink: 1 }]}
              onPress={() => move("list")}
            >
              <ArrowLeft size={18} color={pine} />
              <Text style={[s.link, size(15), { flexShrink: 1 }]}>
                Derslere dön
              </Text>
            </Pressable>
          )}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Dersleri yenile"
            testID="courseRefresh"
            style={s.refresh}
            disabled={m.busy}
            onPress={m.refresh}
          >
            <RefreshCw size={18} color={pine} />
          </Pressable>
        </View>
        {m.status === "offline" &&
          hint("Dersler güncellenemedi. Son kaydedilen listeyi görüyorsun.")}
        {m.notice && (
          <Text accessibilityLiveRegion="polite" style={[s.link, size(15)]}>
            {m.notice}
          </Text>
        )}
        {mode === "list" ? (
          <>
            {m.teacher &&
              action(
                "sourceCreate",
                "Kaynaktan hazırla",
                () => move("source"),
                true,
              )}
            {m.teacher &&
              action("courseCreate", "Ders oluştur", () => move("create"))}
            {!m.courses.length &&
              hint(m.status === "loading" ? "Dersler yükleniyor…" : m.empty)}
            {emptyStudent &&
              action("join-class", "Kodla sınıfa katıl", visitClasses, true)}
            {m.courses.map((c) => (
              <Pressable
                accessibilityRole="button"
                key={c.id}
                testID="courseCard"
                style={[s.row, s.card]}
                onPress={() => move("read", c.id)}
              >
                <View style={s.badge}>
                  <BookOpen size={18} color={ink} />
                </View>
                <View style={{ flex: 1, gap: 5 }}>
                  <Text style={[s.bold, size(16)]}>{c.title}</Text>
                  {hint(
                    (c.rooms.map((r) => r.name).join(", ") ||
                      "Henüz atanmadı") +
                      (m.teacher ? "" : " · " + c.teacher) +
                      " · " +
                      c.topics.length +
                      " konu",
                  )}
                </View>
                <ChevronRight size={18} color={pine} />
              </Pressable>
            ))}
          </>
        ) : mode === "read" ? (
          active && (
            <>
              {hint(
                (active.rooms.map((r) => r.name).join(", ") ||
                  "Henüz atanmadı") +
                  " · " +
                  active.teacher,
              )}
              {heading(active.title)}
              {m.teacher &&
                m.available.length > 0 &&
                action("courseAssign", "Sınıfa ata", () =>
                  move("assign", active.id),
                )}
              {active.material ? (
                <MaterialReader
                  material={active.material}
                  topics={active.topics}
                  prefs={prefs}
                  scores={scores}
                  large={large}
                  spaced={spaced}
                />
              ) : (
                active.topics.map((t, i) => (
                  <View key={i} style={s.topic}>
                    <Text style={[s.bold, size(17)]}>
                      {i + 1}. {t.title}
                    </Text>
                    <Text
                      selectable
                      style={[
                        size(16),
                        {
                          color: ink,
                          lineHeight: spaced
                            ? large
                              ? 40
                              : 34
                            : large
                              ? 30
                              : 25,
                        },
                      ]}
                    >
                      {t.body}
                    </Text>
                  </View>
                ))
              )}
            </>
          )
        ) : (
          <>
            {mode === "source" ? (
              <SourceEditor
                m={m.source}
                large={large}
                spaced={spaced}
                top={scrollTop}
              />
            ) : (
              heading(
                mode === "create"
                  ? "Yeni ders"
                  : (active?.title ?? "Sınıfa ata"),
              )
            )}
            {mode === "create" && (
              <>
                <Text style={[s.bold, size(15)]}>Ders adı</Text>
                <TextInput
                  testID="courseTitle"
                  accessibilityLabel="Ders adı"
                  editable={!m.busy}
                  style={[s.input, size(16)]}
                  maxLength={100}
                  value={m.title}
                  placeholderTextColor="#61726c"
                  placeholder="Örn. Fen bilimleri"
                  onChangeText={m.setTitle}
                />
                {m.topics.map((t, i) => (
                  <View key={i} style={s.editor}>
                    <View style={[s.row, { justifyContent: "space-between" }]}>
                      <Text style={s.link}>KONU {i + 1}</Text>
                      {m.topics.length > 1 && (
                        <Pressable
                          accessibilityRole="button"
                          disabled={m.busy}
                          accessibilityLabel={"Konu " + (i + 1) + " sil"}
                          hitSlop={10}
                          onPress={() => m.remove(i)}
                        >
                          <Trash2 size={19} color="#953f25" />
                        </Pressable>
                      )}
                    </View>
                    <Text style={[s.bold, size(14)]}>Konu başlığı</Text>
                    <TextInput
                      testID={"topicTitle" + i}
                      accessibilityLabel={"Konu başlığı " + (i + 1)}
                      editable={!m.busy}
                      style={[s.input, size(16)]}
                      maxLength={100}
                      placeholderTextColor="#61726c"
                      placeholder="Örn. Suyun hâlleri"
                      value={t.title}
                      onChangeText={(v) => m.editTopic(i, "title", v)}
                    />
                    <Text style={[s.bold, size(14)]}>Konu anlatımı</Text>
                    <TextInput
                      testID={"topicBody" + i}
                      accessibilityLabel={"Konu anlatımı " + (i + 1)}
                      editable={!m.busy}
                      style={[
                        s.input,
                        size(16),
                        {
                          minHeight: 105,
                          maxHeight: 230,
                          textAlignVertical: "top",
                        },
                      ]}
                      multiline
                      maxLength={5000}
                      placeholderTextColor="#61726c"
                      placeholder="Öğrencilerin okuyacağı metni yaz."
                      value={t.body}
                      onChangeText={(v) => m.editTopic(i, "body", v)}
                    />
                  </View>
                ))}
                {m.topics.length < 20 && (
                  <Pressable
                    disabled={m.busy}
                    accessibilityRole="button"
                    style={[s.row, { minHeight: 44 }]}
                    onPress={() => {
                      Keyboard.dismiss();
                      m.add();
                    }}
                  >
                    <Plus size={19} color={pine} />
                    <Text style={[s.link, size(15)]}>Konu ekle</Text>
                  </Pressable>
                )}
              </>
            )}
            {(mode !== "source" || m.source.draft) && (
              <>
                <Text style={[s.bold, size(16)]}>Sınıflar</Text>
                {m.available.map((r) => {
                  const checked = m.selected.includes(r.id);
                  return (
                    <Pressable
                      testID="courseRoom"
                      disabled={m.busy}
                      key={r.id}
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked }}
                      style={[
                        s.row,
                        s.card,
                        checked && {
                          borderColor: pine,
                          backgroundColor: "#e1f2eb",
                        },
                      ]}
                      onPress={() => {
                        Keyboard.dismiss();
                        m.toggle(r.id);
                      }}
                    >
                      <View style={s.box}>
                        {checked && <Check color={pine} size={16} />}
                      </View>
                      <Text style={[s.bold, size(15), { flex: 1 }]}>
                        {r.name}
                      </Text>
                    </Pressable>
                  );
                })}
                {!m.available.length
                  ? hint(
                      "Önce dersi kaydet. Sınıflarım sekmesinde sınıf oluşturduktan sonra dersi açıp atayabilirsin.",
                    )
                  : mode === "create" &&
                    hint("Sınıf seçmezsen dersi yalnızca sen görebilirsin.")}
                {m.error && (
                  <Text
                    accessibilityRole="alert"
                    style={[size(15), { color: "#963311" }]}
                  >
                    {m.error}
                  </Text>
                )}
                {action("courseSave", m.submitText, async () => {
                  Keyboard.dismiss();
                  if (await m.submit()) scrollTop();
                })}
              </>
            )}
          </>
        )}
      </View>
      {mode === "list" && !emptyStudent && children}
    </>
  );
}
const s = StyleSheet.create({
  shelf: {
    gap: 12,
    padding: 16,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: "#dde6df",
    backgroundColor: "white",
  },
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  bold: { color: ink, fontWeight: "800" },
  link: { fontSize: 14, fontWeight: "700", color: pine },
  hint: { color: "#50615a" },
  refresh: { padding: 13, borderRadius: 13, backgroundColor: "#e8f5f1" },
  action: {
    backgroundColor: pine,
    padding: 14,
    borderRadius: 13,
    alignItems: "center",
  },
  badge: { padding: 10, borderRadius: 12, backgroundColor: "#ffedc5" },
  card: {
    backgroundColor: "#f9faf6",
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e1e5de",
  },
  topic: { gap: 8, borderTopWidth: 1, borderColor: "#e1e5de", paddingTop: 14 },
  input: {
    backgroundColor: "white",
    color: ink,
    borderColor: "#bacbc3",
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    minHeight: 46,
  },
  editor: { padding: 12, borderRadius: 15, backgroundColor: "#f4f7f2", gap: 9 },
  box: {
    borderWidth: 1,
    borderColor: pine,
    borderRadius: 4,
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
  },
});
