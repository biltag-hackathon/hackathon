import { useMemo, useEffect, useRef } from "react";
import {
  AppState,
  BackHandler,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { SvgXml } from "react-native-svg";
import {
  ArrowRight,
  ArrowLeft,
  Users,
  UserRound,
  MessagesSquare,
  BookOpen,
  ChartNoAxesColumn,
  Check,
  ChevronRight,
  Clock3,
  Type,
} from "lucide-react-native";
import { openDatabaseAsync } from "expo-sqlite";
import {
  art,
  cover,
  mark,
  lessons,
  createLearningApp,
  view,
} from "@esitai/shared";

import { KnowledgeMap } from "./knowledge-map";
import { Assistant } from "./assistant";
import { LearnerProfile } from "./learner";
import { useLearning } from "@esitai/shared/src/use-learning";
import { exampleFor, select, steps } from "@esitai/shared/src/learning";
import { Courses } from "./courses";
import { Classrooms } from "./classrooms";
import { Account, client, storage } from "./account";
import {
  useIdentity,
  scoreSync,
  type Profile,
} from "@esitai/shared/src/account";

const db = openDatabaseAsync("esitai.sqlite").then(async (conn) => {
  await conn.execAsync(
    "CREATE TABLE IF NOT EXISTS progress (id INTEGER PRIMARY KEY, value TEXT NOT NULL); CREATE TABLE IF NOT EXISTS account_progress (owner TEXT PRIMARY KEY, value TEXT NOT NULL); INSERT OR IGNORE INTO account_progress SELECT 'guest',value FROM progress WHERE id=1;",
  );
  return conn;
});
const ink = "#162f2c",
  pine = "#07644e",
  wash = ["#ffedc5", "#eae4ff", "#d7f1e5"];
export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#f9faf6" }}>
        <StatusBar barStyle="dark-content" />
        <Session />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
function Session() {
  const { profile, ready, error, logout, retry } = useIdentity(client, storage);
  useEffect(() => {
    const change = (status: string) => {
      if (status === "active") client?.auth.startAutoRefresh();
      else client?.auth.stopAutoRefresh();
    };
    change(AppState.currentState ?? "active");
    const sub = AppState.addEventListener("change", change);
    return () => {
      sub.remove();
      client?.auth.stopAutoRefresh();
    };
  }, []);
  if (error)
    return (
      <View style={c.panel}>
        <Text>{error}</Text>
        <Pressable style={c.primary} onPress={retry}>
          <Text>Tekrar dene</Text>
        </Pressable>
        <Pressable onPress={logout}>
          <Text>Çıkış yap</Text>
        </Pressable>
      </View>
    );
  if (!ready) return <Text style={c.panel}>Oturum kontrol ediliyor…</Text>;
  return (
    <Student key={profile?.id ?? "guest"} profile={profile} logout={logout} />
  );
}
function Student({
  profile,
  logout,
}: {
  profile: Profile | null;
  logout: () => Promise<void>;
}) {
  const { useApp, connect, sync } = useMemo(createLearningApp, []);
  const owner = profile?.id ?? "guest";
  const teacher = profile?.role === "teacher";
  const s = useApp(),
    v = view(s),
    ref = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const { screen, go, open, index } = s,
    { lesson, questionIndex, choice, correct, nextIndex, done } = v;
  const home = screen === "home",
    progress = screen === "progress";
  const model = useLearning(client, profile, storage);
  const prefs = model.record.settings;
  const large = prefs ? prefs.reading.includes("large") : s.large;
  const spaced = prefs?.reading.includes("spacing");
  const focus = prefs?.reading.includes("focus");
  const f = (size: number) => ({
    fontSize: size * (large ? 1.2 : 1),
    color: ink,
  });
  useEffect(() => {
    const stop = connect(
      {
        read: async () => {
          const row = await (
            await db
          ).getFirstAsync<{ value: string }>(
            "SELECT value FROM account_progress WHERE owner=?",
            owner,
          );
          return row ? JSON.parse(row.value) : undefined;
        },
        write: async (data) => {
          await (
            await db
          ).runAsync(
            "INSERT OR REPLACE INTO account_progress VALUES(?,?)",
            owner,
            JSON.stringify(data),
          );
        },
      },
      scoreSync(client, profile),
    );
    const listener = AppState.addEventListener("change", (state) => {
      if (state === "active") {
        void sync();
        void model.sync();
      }
    });
    const back = BackHandler.addEventListener("hardwareBackPress", () => {
      if (useApp.getState().screen === "home") return false;
      go("home");
      return true;
    });
    return () => {
      stop();
      listener.remove();
      back.remove();
    };
  }, [owner, profile, connect, sync, useApp, model.sync]);
  useEffect(
    () => ref.current?.scrollTo({ y: 0, animated: false }),
    [screen, questionIndex],
  );
  const action = (text: string, fn: () => void) => (
    <Pressable accessibilityRole="button" style={c.primary} onPress={fn}>
      <Text style={[f(15), c.bold]}>{text}</Text>
      <ArrowRight size={19} color={ink} />
    </Pressable>
  );
  const title = (text: string) => (
    <Text accessibilityRole="header" style={[f(26), c.bold]}>
      {text}
    </Text>
  );
  const p = (text: string) => (
    <Text
      style={[
        f(17),
        { lineHeight: spaced ? (large ? 40 : 34) : large ? 31 : 26 },
      ]}
    >
      {text}
    </Text>
  );
  return (
    <>
      <View
        style={[
          c.row,
          {
            paddingLeft: 16,
            paddingRight: __DEV__ ? 62 : 16,
            paddingVertical: 8,
          },
        ]}
      >
        <Pressable
          style={c.inline}
          onPress={() => go("home")}
          accessibilityRole="button"
        >
          <SvgXml xml={mark} width={36} height={36} />
          <Text style={[f(26), c.bold]}>
            Eşit<Text style={{ color: pine }}>AI</Text>
          </Text>
        </Pressable>
        <View style={c.inline}>
          <Pressable
            accessibilityRole="switch"
            accessibilityState={{ checked: large }}
            accessibilityLabel="Büyük yazı"
            onPress={() =>
              prefs
                ? model.save({
                    ...model.record,
                    settings: select(prefs, steps[2].fields[0], "large"),
                  })
                : s.toggleSize()
            }
            style={[c.circle, large && { backgroundColor: "#bce7d3" }]}
          >
            <Type color={pine} size={21} />
          </Pressable>
          <Account profile={profile} logout={logout} />
        </View>
      </View>
      <ScrollView
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        ref={ref}
        contentContainerStyle={{
          padding: 18,
          gap: 14,
          maxWidth: 650,
          width: "100%",
          alignSelf: "center",
        }}
      >
        {!s.ready ? (
          p("Dersler hazırlanıyor…")
        ) : screen === "assistant" && profile && !teacher ? (
          <Assistant
            owner={profile.id}
            prefs={prefs}
            scores={s.scores}
            study={open}
            large={large}
            top={() => ref.current?.scrollTo({ y: 0, animated: false })}
          />
        ) : screen === "profile" && profile && !teacher ? (
          <LearnerProfile
            model={model}
            scores={s.scores}
            large={large}
            study={open}
            top={() => ref.current?.scrollTo({ y: 0, animated: false })}
          />
        ) : screen === "classes" && profile ? (
          <Classrooms profile={profile} large={large} />
        ) : (
          <Courses
            prefs={prefs}
            scores={s.scores}
            spaced={spaced}
            profile={home ? profile : null}
            large={large}
            scrollTop={() => ref.current?.scrollTo({ y: 0, animated: false })}
          >
            <View style={c.row}>
              {home || progress ? (
                <View style={c.inline}>
                  <Text style={c.meta}>
                    {teacher ? "Ders önizleme" : "Matematik"}
                  </Text>
                  <ChevronRight size={14} color={pine} />
                  <Text style={c.meta}>5. sınıf</Text>
                </View>
              ) : (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => go("home")}
                  style={c.inline}
                >
                  <ArrowLeft color={pine} size={18} />
                  <Text style={c.meta}>Derslerim</Text>
                </Pressable>
              )}
              <Text style={[c.meta, { color: pine }]}>{v.status}</Text>
            </View>
            {home && (
              <View style={c.hero}>
                <Text style={[c.eyebrow, { color: "#b0ebce" }]}>ÜNİTE 01</Text>
                <Text style={[f(27), c.bold, { color: "white" }]}>
                  Kesirlerin dünyası
                </Text>
                <Text
                  style={[
                    f(15),
                    { color: "#e0f1e8", lineHeight: 22, maxWidth: "86%" },
                  ]}
                >
                  Bütünü parçalara ayır, denk kesirleri keşfet ve karşılaştır.
                </Text>
                <View style={{ marginTop: 32 }}>
                  {action(
                    nextIndex < 0
                      ? "Tekrarla"
                      : done || Object.keys(s.answers).length
                        ? "Devam et"
                        : "Derse başla",
                    () => open(Math.max(0, nextIndex)),
                  )}
                </View>
                {!large && !focus && (
                  <View
                    pointerEvents="none"
                    style={{
                      position: "absolute",
                      bottom: 0,
                      right: -6,
                      width: "51%",
                      aspectRatio: 1.59,
                    }}
                  >
                    <SvgXml xml={cover} width="100%" height="100%" />
                  </View>
                )}
              </View>
            )}
            {home || progress ? (
              <>
                {progress && (
                  <View style={[c.panel, { backgroundColor: wash[2] }]}>
                    {title("İlerlemem")}
                    {p(
                      done +
                        " ders tamamlandı · " +
                        Object.values(s.scores).reduce((a, b) => a + b, 0) +
                        " doğru / 9 soru",
                    )}
                  </View>
                )}
                {progress && profile && !teacher && (
                  <KnowledgeMap
                    progress={s}
                    owner={owner}
                    room={model.record.sharedClass}
                    minutes={prefs?.minutes ?? 15}
                    study={open}
                    large={large}
                    spaced={spaced}
                    scroll={(y) =>
                      ref.current?.scrollTo({ y, animated: false })
                    }
                  />
                )}
                <View style={[c.row, { flexWrap: "wrap", gap: 8 }]}>
                  <Text style={[f(20), c.bold]}>
                    {home
                      ? teacher
                        ? "Ders materyalleri"
                        : "Ders yolculuğum"
                      : "Ders sonuçları"}
                  </Text>
                  <Text style={c.meta}>{done} / 3 tamamlandı</Text>
                </View>
                {lessons.map((l, i) => {
                  const best = s.scores[l.id],
                    answered = s.answers[l.id]?.length ?? 0;
                  return (
                    <Pressable
                      accessibilityRole="button"
                      key={l.id}
                      testID={"lesson-" + l.id}
                      accessibilityLabel={
                        l.title +
                        (best === undefined ? "" : ", " + best + " doğru")
                      }
                      style={c.card}
                      onPress={() => open(i)}
                    >
                      <View
                        style={{
                          backgroundColor: wash[i],
                          width: focus ? "4%" : "25%",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        {!focus && (
                          <SvgXml width={72} height={72} xml={art[i]} />
                        )}
                      </View>
                      <View style={{ flex: 1, gap: 9, padding: 14 }}>
                        <Text style={[f(17), c.bold]}>{l.title}</Text>
                        <View style={c.inline}>
                          <Clock3 size={15} color={pine} />
                          <Text style={c.meta}>
                            {l.minutes} dk ·{" "}
                            {best !== undefined
                              ? best + "/3 doğru"
                              : answered
                                ? answered + "/3 yanıtlandı"
                                : "3 soru"}
                          </Text>
                        </View>
                      </View>
                      <View
                        style={{ paddingRight: 12, justifyContent: "center" }}
                      >
                        {best !== undefined ? (
                          <Check color={pine} />
                        ) : (
                          <ChevronRight size={20} color={pine} />
                        )}
                      </View>
                    </Pressable>
                  );
                })}
              </>
            ) : (
              <View style={c.panel}>
                <Text style={c.eyebrow}>
                  {screen === "quiz"
                    ? "SORU 0" + (questionIndex + 1) + " / 03"
                    : "DERS 0" + (index + 1)}
                </Text>
                {screen === "lesson" ? (
                  <>
                    {title(lesson.title)}
                    {p(lesson.intro)}
                    <View style={[c.panel, { backgroundColor: wash[index] }]}>
                      <View style={[c.inline, { gap: 4 }]}>
                        {Array.from({ length: lesson.parts }, (_, i) => (
                          <View
                            key={i}
                            style={{
                              height: 52,
                              flex: 1,
                              borderRadius: 5,
                              borderWidth: 2,
                              borderColor: ink,
                              backgroundColor:
                                i < lesson.filled ? pine : "white",
                            }}
                          />
                        ))}
                      </View>
                      <Text style={[f(23), c.bold, { textAlign: "center" }]}>
                        {lesson.caption}
                      </Text>
                    </View>
                    {p(exampleFor(index, prefs))}
                    {action(v.startText, v.start)}
                  </>
                ) : screen === "quiz" ? (
                  <>
                    {title(v.prompt)}
                    {v.options.map((o, i) => (
                      <Pressable
                        key={o}
                        accessibilityRole="button"
                        disabled={choice !== undefined}
                        style={[
                          c.option,
                          {
                            backgroundColor:
                              choice === undefined
                                ? "white"
                                : i === correct
                                  ? wash[2]
                                  : choice === i
                                    ? "#ffddcf"
                                    : "white",
                          },
                        ]}
                        onPress={() => s.answer(i)}
                      >
                        <Text style={[f(18), c.bold]}>
                          {"ABC"[i]} {o}
                        </Text>
                        {choice !== undefined && i === correct && (
                          <Check color={pine} />
                        )}
                      </Pressable>
                    ))}
                    {choice !== undefined && (
                      <>
                        {p(
                          (choice === correct
                            ? "Doğru! "
                            : "Doğru yanıt " + v.options[correct] + ". ") +
                            v.why,
                        )}
                        {action(
                          questionIndex === 2 ? "Sonucu gör" : "Sonraki soru",
                          s.next,
                        )}
                      </>
                    )}
                  </>
                ) : (
                  <>
                    {title(v.result + " / 3 doğru")}
                    {p(
                      v.result === 3
                        ? "Tüm soruları doğru yanıtladın."
                        : "Dersi tekrar edebilir veya bir sonraki konuya geçebilirsin.",
                    )}
                    {action("İlerlemem", () => go("progress"))}
                    {action("Tekrar çöz", s.retry)}
                  </>
                )}
              </View>
            )}
          </Courses>
        )}
      </ScrollView>
      <View style={[c.row, { backgroundColor: "white", padding: 12 }]}>
        {(
          [
            ["home", "Derslerim", BookOpen],
            ...(profile ? [["classes", "Sınıflarım", Users] as const] : []),
            ["progress", "İlerlemem", ChartNoAxesColumn],
            ...(profile && !teacher
              ? [
                  ["assistant", "Asistan", MessagesSquare] as const,
                  ["profile", "Profilim", UserRound] as const,
                ]
              : []),
          ] as const
        ).map(([id, name, Icon]) => {
          const active =
            id ===
            (screen === "profile" ||
            screen === "classes" ||
            screen === "assistant" ||
            progress
              ? screen
              : "home");
          return (
            <Pressable
              testID={"tab-" + id}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              style={[
                c.inline,
                {
                  flex: 1,
                  flexDirection: profile ? "column" : "row",
                  justifyContent: "center",
                  paddingVertical: 10,
                  backgroundColor: active ? "#dff1e9" : "white",
                  borderRadius: 14,
                },
              ]}
              key={id}
              onPress={() => go(id)}
            >
              <Icon size={19} color={pine} />
              <Text
                numberOfLines={1}
                adjustsFontSizeToFit
                style={[f(profile ? 11 : 14), c.bold]}
              >
                {name}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </>
  );
}
const c = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bold: { fontWeight: "800", letterSpacing: -0.4 },
  inline: { flexDirection: "row", alignItems: "center", gap: 6 },
  circle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  primary: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#ffcb5a",
    padding: 14,
    borderRadius: 14,
  },
  meta: { fontSize: 13, color: "#53655f", fontWeight: "600" },
  hero: { backgroundColor: "#075645", borderRadius: 24, padding: 21, gap: 9 },
  eyebrow: { color: pine, fontWeight: "800", letterSpacing: 1.5, fontSize: 12 },
  panel: { padding: 20, borderRadius: 22, backgroundColor: "white", gap: 17 },
  card: {
    flexDirection: "row",
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#e1e5de",
    borderRadius: 19,
    overflow: "hidden",
    minHeight: 86,
  },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#a9c2b9",
    padding: 15,
  },
});
