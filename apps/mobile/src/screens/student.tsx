import { Text, Typography } from "./type";
import {
  subjects,
  swatches,
  learningOverview,
} from "@esitai/shared/src/library";
import {
  Games,
  Overview,
  Library,
  GradePicker,
  GradeSheet,
  CourseCards,
} from "./studio";
import { useLibrary } from "@esitai/shared/src/use-library";
import { setForeground } from "@esitai/shared/src/polling";
import { BannerFill, Completion } from "./surface";
import { useMemo, useEffect, useRef, useState } from "react";
import {
  AppState,
  useWindowDimensions,
  BackHandler,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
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
  House,
  LibraryBig,
  QrCode,
  Gamepad2,
  FlaskConical,
  ChartNoAxesColumn,
  LayoutDashboard,
  Check,
  Clock3,
  Type,
  Ellipsis,
} from "lucide-react-native";
import { openDatabaseAsync } from "expo-sqlite";
import {
  addScores,
  art,
  mark,
  lessons,
  createLearningApp,
  view,
} from "@esitai/shared";
import { smsScores } from "@esitai/shared/src/access";

import BookStorage from "expo-sqlite/kv-store";
import { useBookHistory } from "@esitai/shared/src/use-books";
import { Access, useStudentAccess } from "./access";
import { SmsInbox } from "./sms-inbox";
import { useLearning } from "@esitai/shared/src/use-learning";
import { useStudy } from "@esitai/shared/src/use-study";
import { studyLesson } from "@esitai/shared/src/reader";
import { ReaderSettings, LessonPanel, speaker } from "./reader";
import { Courses } from "./courses";
import { Account, client, storage } from "./account";
import { lessonItem, useQuizHelp } from "@esitai/shared/src/use-quiz-help";
import { QuizHelper, quizApi } from "./quiz-help";
import { AnswerKey } from "./answer-key";
import {
  useIdentity,
  scoreSync,
  type Profile,
} from "@esitai/shared/src/account";
import { renk } from "./theme";
import { useKeyboardHeight } from "./keyboard";

const db = openDatabaseAsync("esitai.sqlite").then(async (conn) => {
  await conn.execAsync(
    "CREATE TABLE IF NOT EXISTS progress (id INTEGER PRIMARY KEY, value TEXT NOT NULL); CREATE TABLE IF NOT EXISTS account_progress (owner TEXT PRIMARY KEY, value TEXT NOT NULL); INSERT OR IGNORE INTO account_progress SELECT 'guest',value FROM progress WHERE id=1;",
  );
  return conn;
});
const ink = renk.inkMavi,
  pine = renk.teal,
  wash = ["#ffebc7", "#e8e3ff", "#cff2ea"];
function Optical(
  props: React.ComponentProps<typeof import("./optical").default>,
) {
  const module: typeof import("./optical") = require("./optical");
  const Screen = module.default;
  return <Screen {...props} />;
}
// Screens below load on first visit, so the home screen opens faster.
function Laboratory(
  props: React.ComponentProps<typeof import("./lab").Laboratory>,
) {
  const module: typeof import("./lab") = require("./lab");
  const Screen = module.Laboratory;
  return <Screen {...props} />;
}
function TeacherPanel(
  props: React.ComponentProps<typeof import("./radar").TeacherPanel>,
) {
  const module: typeof import("./radar") = require("./radar");
  const Screen = module.TeacherPanel;
  return <Screen {...props} />;
}
function KnowledgeMap(
  props: React.ComponentProps<typeof import("./knowledge-map").KnowledgeMap>,
) {
  const module: typeof import("./knowledge-map") = require("./knowledge-map");
  const Screen = module.KnowledgeMap;
  return <Screen {...props} />;
}
function Assistant(
  props: React.ComponentProps<typeof import("./assistant").Assistant>,
) {
  const module: typeof import("./assistant") = require("./assistant");
  const Screen = module.Assistant;
  return <Screen {...props} />;
}
function LearnerProfile(
  props: React.ComponentProps<typeof import("./learner").LearnerProfile>,
) {
  const module: typeof import("./learner") = require("./learner");
  const Screen = module.LearnerProfile;
  return <Screen {...props} />;
}
function Classrooms(
  props: React.ComponentProps<typeof import("./classrooms").Classrooms>,
) {
  const module: typeof import("./classrooms") = require("./classrooms");
  const Screen = module.Classrooms;
  return <Screen {...props} />;
}
/** Lifts the whole screen above the Android keyboard. */
function KeyboardRoom({ children }: { children: React.ReactNode }) {
  const keyboard = useKeyboardHeight();
  return <View style={{ flex: 1, paddingBottom: keyboard }}>{children}</View>;
}
export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#f2f5fc" }}>
        <StatusBar barStyle="dark-content" />
        <Typography>
          <KeyboardRoom>
            <Session />
          </KeyboardRoom>
        </Typography>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
function Session() {
  const { profile, ready, error, logout, retry } = useIdentity(client, storage);
  useEffect(() => {
    const change = (status: string) => {
      setForeground(status === "active");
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
    { questionIndex, choice, nextIndex, done } = v;
  const home = screen === "home",
    progress = screen === "progress";
  const reach = useStudentAccess(
    profile && !teacher ? profile.id : null,
    screen === "access" || screen === "sms",
  );
  const books = useBookHistory(
    client,
    BookStorage,
    profile && !teacher ? profile.id : null,
    screen,
  );
  const model = useLearning(client, profile, storage);
  const prefs = model.record.settings;
  // SMS questions follow the student's grade; SMS results count as lesson scores,
  // which reach the teacher through the existing score sync.
  reach.setGrade(prefs?.grade ?? s.practice.grade);
  const smsEarned = useMemo(
    () => smsScores(reach.saved.events),
    [reach.saved.events],
  );
  useEffect(() => addScores(useApp, smsEarned), [useApp, smsEarned, s.ready]);
  const m = useStudy(s, model, speaker);
  const help = useQuizHelp(
    client,
    quizApi,
    screen === "quiz" ? lessonItem(lessons[index], questionIndex) : undefined,
    prefs?.grade ?? s.practice.grade ?? 5,
  );
  const { r } = m;
  const { width, fontScale } = useWindowDimensions();
  const devMenu = __DEV__;
  const headerInset = width < 360 ? 12 : 16;
  const textScale = fontScale * (r.large ? 1.2 : 1);
  const shelf = useLibrary(s, prefs, () =>
    ref.current?.scrollTo({ y: 0, animated: false }),
  );
  const [picking, setPicking] = useState(false);
  // The fraction pilot belongs to 5th grade; other grades see their courses.
  const fractions = teacher || shelf.grade === undefined || shelf.grade === 5;
  // Bottom menu: at most four main tabs plus "Daha fazla" so it fits one row.
  // Library, lab and games are also on the home page's Keşfet cards.
  type Tab = readonly [Parameters<typeof go>[0], string, typeof House];
  const mainTabs: Tab[] = teacher
    ? [
        ["panel", "Panel", LayoutDashboard],
        ["classes", "Sınıflarım", Users],
        ["home", "Dersler", House],
        ["library", "Kütüphane", LibraryBig],
      ]
    : profile
      ? [
          ["home", "Derslerim", House],
          ["classes", "Sınıflarım", Users],
          ["assistant", "Asistan", MessagesSquare],
          ["progress", "İlerlemem", ChartNoAxesColumn],
        ]
      : [
          ["home", "Derslerim", House],
          ["library", "Kütüphane", LibraryBig],
          ["progress", "İlerlemem", ChartNoAxesColumn],
        ];
  const moreTabs: Tab[] = (
    [
      ["library", "Kütüphane", LibraryBig],
      ["games", "Oyunlar", Gamepad2],
      ["lab", "Sanal laboratuvar", FlaskConical],
      ["optical", "QR aktar", QrCode],
      ...(profile && !teacher
        ? [["profile", "Profilim", UserRound] as const]
        : []),
    ] as Tab[]
  ).filter(
    // Teachers reach the lab and games from "Öğretim araçları" on Dersler;
    // QR transfer stays in their menu.
    ([id]) =>
      (!teacher || id === "optical") && !mainTabs.some(([t]) => t === id),
  );
  const [moreOpen, setMoreOpen] = useState(false);
  // Teachers start on the class panel; tests and own progress are student screens.
  const landed = useRef("");
  useEffect(() => {
    if (!teacher || !profile || landed.current === profile.id) return;
    landed.current = profile.id;
    if (screen === "home") go("panel");
  }, [teacher, profile, screen, go]);
  useEffect(() => {
    if (
      teacher &&
      (screen === "quiz" || screen === "progress" || screen === "result")
    )
      go("home");
  }, [teacher, screen, go]);
  // "Senin için" leaves out the topic the hero card already suggests.
  const heroTopic = learningOverview(
    s.practice,
    s.scores,
    nextIndex,
    prefs,
    shelf.grade,
  ).next?.id;
  const picks = shelf.picks.filter((t) => t.id !== heroTopic);
  const current =
    screen === "access" || screen === "sms"
      ? "assistant"
      : [...mainTabs, ...moreTabs].some(([t]) => t === screen)
        ? screen
        : "home";
  const visit = (id: Tab[0]) => {
    if (id === "library") shelf.back();
    go(id);
  };
  const large = r.large,
    spaced = r.spacing || r.readable,
    focus = r.focus || r.lite;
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
    [screen, questionIndex, m.step],
  );
  // The bottom menu steps aside for the keyboard; in the chat the field stays in view.
  const keyboard = useKeyboardHeight();
  useEffect(() => {
    if (keyboard && (screen === "assistant" || screen === "sms"))
      setTimeout(() => ref.current?.scrollToEnd({ animated: true }), 60);
  }, [keyboard, screen]);
  return (
    <>
      <View
        style={[
          c.row,
          {
            backgroundColor: "white",
            borderBottomWidth: StyleSheet.hairlineWidth,
            borderBottomColor: "#d8e4eb",
            paddingLeft: headerInset,
            paddingRight: devMenu ? 62 : headerInset,
            paddingVertical: 8,
          },
        ]}
      >
        <Pressable
          style={[c.inline, { minHeight: 44, gap: 4, flexShrink: 1 }]}
          accessibilityLabel="EşitAI"
          onPress={() => go("home")}
          accessibilityRole="button"
        >
          {width >= (devMenu ? 380 : 320) && !large && fontScale <= 1.1 && (
            <SvgXml xml={mark} width={29} height={30} />
          )}
          <Text
            adjustsFontSizeToFit
            numberOfLines={1}
            style={[f(width < 390 ? 19 : 21), c.bold, { flexShrink: 1 }]}
          >
            Eşit<Text style={{ color: pine }}>AI</Text>
          </Text>
        </Pressable>
        <View style={[c.inline, { gap: 4 }]}>
          <ReaderSettings m={m} />
          <Pressable
            accessibilityRole="switch"
            accessibilityState={{ checked: large }}
            accessibilityLabel="Büyük yazı"
            onPress={() => m.toggle("large")}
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
          padding: width < 360 ? 13 : 18,
          gap: 14,
          maxWidth: 650,
          width: "100%",
          alignSelf: "center",
        }}
      >
        {!s.ready ? (
          <Text style={f(16)}>Dersler hazırlanıyor…</Text>
        ) : screen === "optical" ? (
          <Optical
            back={() => go("home")}
            r={r}
            top={() => ref.current?.scrollTo({ y: 0, animated: false })}
          />
        ) : screen === "games" ? (
          <Games
            s={s}
            r={r}
            top={() => ref.current?.scrollTo({ y: 0, animated: false })}
          />
        ) : screen === "library" ? (
          <Library s={s} r={r} m={shelf} teacher={teacher} />
        ) : screen === "lab" ? (
          <Laboratory
            owner={profile?.id ?? "guest"}
            grade={prefs?.grade}
            scroll={(y) => ref.current?.scrollTo({ y, animated: false })}
            role={profile?.role ?? "guest"}
            rooms={model.record.rooms}
            reader={r}
            top={() => ref.current?.scrollTo({ y: 0, animated: false })}
          />
        ) : screen === "access" && profile && !teacher ? (
          <Access
            m={reach}
            large={large}
            spaced={spaced}
            back={() => go("assistant")}
            inbox={() => go("sms")}
          />
        ) : screen === "sms" && profile && !teacher ? (
          <SmsInbox m={reach} large={large} back={() => go("access")} />
        ) : screen === "assistant" && profile && !teacher ? (
          <Assistant
            access={() => go("access")}
            sms={() => go("sms")}
            owner={profile.id}
            prefs={prefs}
            scores={s.scores}
            study={open}
            large={large}
            top={() => ref.current?.scrollTo({ y: 0, animated: false })}
            end={() => ref.current?.scrollToEnd({ animated: true })}
          />
        ) : screen === "profile" && profile && !teacher ? (
          <LearnerProfile
            reading={m.reading}
            books={books}
            model={model}
            scores={s.scores}
            large={large}
            study={open}
            top={() => ref.current?.scrollTo({ y: 0, animated: false })}
          />
        ) : screen === "panel" && profile && teacher ? (
          <TeacherPanel
            owner={profile.id}
            classes={() => go("classes")}
            courses={() => go("home")}
            large={large}
          />
        ) : screen === "classes" && profile ? (
          <Classrooms profile={profile} large={large} />
        ) : (
          <Courses
            prefs={prefs}
            scores={s.scores}
            spaced={spaced}
            visitClasses={() => go("classes")}
            visitPanel={() => go("panel")}
            profile={home ? profile : null}
            large={large}
            scrollTop={() => ref.current?.scrollTo({ y: 0, animated: false })}
          >
            <View style={[c.row, { flexWrap: "wrap", gap: 8 }]}>
              {home || progress ? (
                <Text style={[f(17), c.bold, { flexShrink: 1 }]}>
                  {home
                    ? profile
                      ? "Merhaba, " + profile.display_name.split(/\s+/)[0]
                      : "Öğrenme alanım"
                    : teacher
                      ? "Sonuçlar"
                      : "İlerlemem"}
                </Text>
              ) : (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => go("home")}
                  style={[c.inline, { minHeight: 44 }]}
                >
                  <ArrowLeft color={pine} size={18} />
                  <Text style={c.meta}>Derslerim</Text>
                </Pressable>
              )}
              <Text
                style={[
                  c.meta,
                  {
                    color: s.savingError ? "#90251e" : pine,
                    backgroundColor: s.savingError ? "#ffebe7" : "#e1f3ed",
                    borderRadius: 14,
                    overflow: "hidden",
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    flexShrink: 1,
                    fontSize: 12,
                  },
                ]}
              >
                {v.status}
              </Text>
            </View>
            {home && !teacher && shelf.grade === undefined && (
              <GradePicker r={r} choose={shelf.setGrade} />
            )}
            <GradeSheet
              r={r}
              visible={picking}
              title="Kaçıncı sınıftasın?"
              current={shelf.grade}
              mine={shelf.grade}
              choose={shelf.setGrade}
              close={() => setPicking(false)}
            />
            {(home || progress) && (
              <Overview
                s={s}
                shelf={shelf}
                prefs={prefs}
                r={r}
                teacher={teacher}
                progress={progress}
                part={teacher ? "explore" : home ? "hero" : "all"}
              />
            )}
            {home || progress ? (
              <>
                {progress && fractions && (
                  <View
                    style={[
                      c.hero,
                      c.inline,
                      {
                        gap: 16,
                        flexDirection:
                          width < 300 * textScale ? "column" : "row",
                      },
                    ]}
                  >
                    <BannerFill contrast={r.contrast} />
                    <View
                      style={{ alignItems: "center", justifyContent: "center" }}
                    >
                      <Completion count={done} total={lessons.length} />
                      <Text
                        maxFontSizeMultiplier={1.2}
                        style={{
                          position: "absolute",
                          color: "white",
                          fontWeight: "800",
                          fontSize: 17,
                        }}
                      >
                        %{Math.round((100 * done) / lessons.length)}
                      </Text>
                    </View>
                    <View style={{ flexShrink: 1, gap: 6 }}>
                      <Text
                        accessibilityRole="header"
                        style={[f(22), c.bold, { color: "white" }]}
                      >
                        {"Kesirlerin dünyası"}
                      </Text>
                      <Text style={[f(15), { color: "#e1f3f5" }]}>
                        {done} ders tamamlandı ·{" "}
                        {Object.values(s.scores).reduce((a, b) => a + b, 0)}{" "}
                        doğru /{" "}
                        {lessons.reduce((a, b) => a + b.questions.length, 0)}{" "}
                        soru
                      </Text>
                    </View>
                  </View>
                )}
                {progress && profile && !teacher && (
                  <KnowledgeMap
                    books={books}
                    access={reach.saved.events}
                    progress={s}
                    owner={owner}
                    room={model.record.sharedClass}
                    radar={
                      !model.record.pending && model.record.sharedClass
                        ? {
                            revision: model.record.revision,
                            name:
                              model.record.rooms.find(
                                (c) => c.id === model.record.sharedClass,
                              )?.name ?? "Seçili sınıf",
                          }
                        : undefined
                    }
                    minutes={prefs?.minutes ?? 15}
                    study={open}
                    large={large}
                    spaced={spaced}
                    scroll={(y) =>
                      ref.current?.scrollTo({ y, animated: false })
                    }
                  />
                )}
                {home && !teacher && shelf.grade !== undefined && (
                  <CourseCards
                    s={s}
                    r={r}
                    shelf={shelf}
                    change={() =>
                      shelf.fromProfile ? go("profile") : setPicking(true)
                    }
                  />
                )}
                {fractions && (
                  <>
                    <View style={[c.row, { flexWrap: "wrap", gap: 8 }]}>
                      <Text style={[f(width < 380 ? 18 : 20), c.bold]}>
                        {home
                          ? teacher
                            ? "Ders materyalleri"
                            : "Kesirlerin dünyası"
                          : "Kesir sonuçları"}
                      </Text>
                      {!teacher && (
                        <View style={{ gap: 5, alignItems: "flex-end" }}>
                          <Text style={[c.meta, { fontSize: 12 }]}>
                            {done} / {lessons.length} tamamlandı
                          </Text>
                          <View
                            style={{
                              width: 94,
                              height: 6,
                              borderRadius: 3,
                              backgroundColor: "#dbe6e9",
                            }}
                          >
                            <View
                              style={{
                                width: ((done / lessons.length) * 100 +
                                  "%") as `${number}%`,
                                height: 6,
                                borderRadius: 3,
                                backgroundColor: "#0b967f",
                              }}
                            />
                          </View>
                        </View>
                      )}
                    </View>
                    {lessons.map((l, i) => {
                      const label = studyLesson(i, r, prefs).title,
                        best = s.scores[l.id],
                        answered = s.answers[l.id]?.length ?? 0;
                      return (
                        <Pressable
                          accessibilityRole="button"
                          key={l.id}
                          testID={"lesson-" + l.id}
                          accessibilityLabel={
                            label +
                            (best === undefined ? "" : ", " + best + " doğru")
                          }
                          style={[
                            c.card,
                            r.contrast && {
                              borderColor: "black",
                              borderWidth: 2,
                            },
                          ]}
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
                              <SvgXml width="85%" height={72} xml={art[i]} />
                            )}
                          </View>
                          <View style={{ flex: 1, gap: 7, padding: 12 }}>
                            <Text
                              style={[f(width < 355 ? 15 : 16), c.bold]}
                              accessibilityLanguage={m.en ? "en-US" : "tr-TR"}
                            >
                              {label}
                            </Text>
                            <View style={c.inline}>
                              <Clock3 size={15} color={pine} />
                              <Text style={c.meta}>
                                {l.minutes} dk ·{" "}
                                {best !== undefined
                                  ? best + "/" + l.questions.length + " doğru"
                                  : answered
                                    ? answered +
                                      "/" +
                                      l.questions.length +
                                      " yanıtlandı"
                                    : l.questions.length + " soru"}
                              </Text>
                            </View>
                          </View>
                          <View
                            style={{
                              paddingRight: 10,
                              justifyContent: "center",
                            }}
                          >
                            {best !== undefined ? (
                              <View style={c.completed}>
                                <Check size={17} color="white" />
                              </View>
                            ) : (
                              <View
                                style={[
                                  c.completed,
                                  { backgroundColor: "#e8f5f1" },
                                ]}
                              >
                                <ArrowRight size={17} color={pine} />
                              </View>
                            )}
                          </View>
                        </Pressable>
                      );
                    })}
                  </>
                )}
                {home && !teacher && picks.length > 0 && (
                  <>
                    <View style={[c.row, { flexWrap: "wrap" }]}>
                      <Text style={[f(19), c.bold]}>Senin için</Text>
                      <Pressable
                        accessibilityRole="button"
                        style={[c.inline, { minHeight: 44 }]}
                        onPress={() => {
                          shelf.reset();
                          shelf.back();
                          go("library");
                        }}
                      >
                        <Text
                          style={[f(14), { color: pine, fontWeight: "700" }]}
                        >
                          Tüm konular
                        </Text>
                        <ArrowRight size={17} color={pine} />
                      </Pressable>
                    </View>
                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      style={{ marginHorizontal: -4, flexGrow: 0 }}
                      contentContainerStyle={{
                        gap: 10,
                        paddingHorizontal: 4,
                        paddingBottom: 4,
                      }}
                    >
                      {picks.map((t) => (
                        <Pressable
                          accessibilityRole="button"
                          key={t.id}
                          style={[
                            c.card,
                            {
                              flexDirection: "column",
                              width: Math.min(220, width * 0.58),
                              padding: 14,
                              gap: 8,
                            },
                          ]}
                          onPress={() => {
                            go("library");
                            shelf.open(t.id);
                          }}
                        >
                          <Text
                            style={[
                              f(13),
                              {
                                alignSelf: "flex-start",
                                backgroundColor: swatches[t.subject][0],
                                color: swatches[t.subject][1],
                                fontWeight: "700",
                                paddingVertical: 4,
                                paddingHorizontal: 8,
                                borderRadius: 9,
                                overflow: "hidden",
                              },
                            ]}
                          >
                            {subjects[t.subject]}
                          </Text>
                          <Text numberOfLines={2} style={[f(16), c.bold]}>
                            {t.title}
                          </Text>
                          <Text style={c.meta}>
                            {s.practice.bookmarks.includes(t.id)
                              ? "Kaydedildi · "
                              : ""}
                            {t.minutes} dk · {t.questions.length} soru
                          </Text>
                        </Pressable>
                      ))}
                    </ScrollView>
                  </>
                )}
                {home && !teacher && (
                  <Overview
                    s={s}
                    shelf={shelf}
                    prefs={prefs}
                    r={r}
                    teacher={teacher}
                    progress={false}
                    part="explore"
                  />
                )}
              </>
            ) : (
              <LessonPanel
                m={m}
                lesson={screen === "lesson"}
                quiz={screen === "quiz"}
                choice={choice}
                questionIndex={questionIndex}
                index={index}
                answer={s.answer}
                retry={s.retry}
                answerKey={
                  teacher ? (
                    <AnswerKey
                      large={r.large}
                      questions={lessons[index].questions.map(
                        ([prompt, options, correct, why]) => ({
                          prompt,
                          options,
                          correct,
                          why,
                        }),
                      )}
                    />
                  ) : undefined
                }
                helper={
                  !teacher && screen === "quiz" ? (
                    <QuizHelper
                      h={help}
                      answered={choice !== undefined}
                      chosen={choice}
                      large={!!prefs?.reading?.includes("large")}
                    />
                  ) : undefined
                }
              />
            )}
          </Courses>
        )}
      </ScrollView>
      <View
        style={[
          c.row,
          keyboard > 0 && { display: "none" },
          {
            backgroundColor: "white",
            paddingVertical: 6,
            paddingHorizontal: 6,
            gap: 4,
            borderTopWidth: StyleSheet.hairlineWidth,
            borderTopColor: "#dbe5eb",
          },
        ]}
      >
        {[
          ...mainTabs,
          ...(moreTabs.length
            ? [["more", "Daha fazla", Ellipsis] as const]
            : []),
        ].map(([id, name, Icon]) => {
          const active =
            id === "more"
              ? moreTabs.some(([t]) => t === current) || moreOpen
              : id === current;
          return (
            <Pressable
              testID={"tab-" + id}
              accessibilityRole="tab"
              accessibilityLabel={name}
              accessibilityState={{ selected: active }}
              style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
                paddingVertical: 6,
                gap: 3,
                minHeight: r.targets ? 62 : 52,
                backgroundColor: active ? "#d5f7ef" : "white",
                borderRadius: 14,
              }}
              key={id}
              onPress={() => (id === "more" ? setMoreOpen(true) : visit(id))}
            >
              <Icon
                size={22}
                strokeWidth={active ? 2.5 : 2}
                color={active ? pine : "#536778"}
              />
              <Text
                maxFontSizeMultiplier={1.4}
                numberOfLines={1}
                adjustsFontSizeToFit
                style={[
                  f(13),
                  {
                    color: active ? "#00594f" : "#516475",
                    fontWeight: active ? "800" : "600",
                  },
                ]}
              >
                {name}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Modal
        visible={moreOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setMoreOpen(false)}
      >
        <Pressable
          accessibilityLabel="Kapat"
          style={{ flex: 1, backgroundColor: "rgba(10,30,28,0.35)" }}
          onPress={() => setMoreOpen(false)}
        />
        <SafeAreaView
          edges={["bottom"]}
          style={{
            backgroundColor: "white",
            borderTopLeftRadius: 22,
            borderTopRightRadius: 22,
            padding: 16,
            gap: 6,
          }}
          accessibilityViewIsModal
        >
          <Text accessibilityRole="header" style={[f(18), c.bold]}>
            Daha fazla
          </Text>
          {moreTabs.map(([id, name, Icon]) => (
            <Pressable
              key={id}
              testID={"tab-" + id}
              accessibilityRole="button"
              accessibilityLabel={name}
              style={[
                c.inline,
                {
                  gap: 14,
                  minHeight: r.targets ? 62 : 52,
                  paddingHorizontal: 12,
                  borderRadius: 14,
                  backgroundColor: id === current ? "#d5f7ef" : "white",
                },
              ]}
              onPress={() => {
                setMoreOpen(false);
                visit(id);
              }}
            >
              <Icon size={22} color={pine} />
              <Text style={[f(16), { fontWeight: "700" }]}>{name}</Text>
            </Pressable>
          ))}
        </SafeAreaView>
      </Modal>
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
    backgroundColor: "#ffd16a",
    padding: 14,
    borderRadius: 14,
  },
  meta: { fontSize: 13, color: "#536778", fontWeight: "600", flexShrink: 1 },
  completed: {
    height: 28,
    width: 28,
    borderRadius: 14,
    backgroundColor: pine,
    alignItems: "center",
    justifyContent: "center",
  },
  hero: {
    backgroundColor: "#12384b",
    borderRadius: 23,
    padding: 20,
    gap: 10,
    overflow: "hidden",
  },
  eyebrow: { color: pine, fontWeight: "800", letterSpacing: 1.5, fontSize: 12 },
  panel: { padding: 20, borderRadius: 22, backgroundColor: "white", gap: 17 },
  card: {
    flexDirection: "row",
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#dce6e8",
    boxShadow: "0 5px 14px rgba(22,41,89,0.067)",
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
