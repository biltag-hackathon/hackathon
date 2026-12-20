import { GameCanvas as Canvas } from "./graphics";
import { Text } from "./type";
import { covers } from "./covers";
import { useState, useEffect } from "react";
import {
  View,
  Image,
  Pressable,
  StyleSheet,
  TextInput,
  ScrollView,
  Modal,
  AccessibilityInfo,
  BackHandler,
  Platform,
  useWindowDimensions,
} from "react-native";
import { SvgXml } from "react-native-svg";
import { requireOptionalNativeModule } from "expo";
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  ArrowLeft,
  Search,
  ChevronDown,
  ChevronRight,
  Calculator,
  X,
  Leaf,
  Languages,
  Landmark,
  Code,
  Sun,
  Flag,
} from "lucide-react-native";
import { type App, lessons, view } from "@esitai/shared";
import type { Preferences } from "@esitai/shared/src/learning";
import { type Reader, studyLesson } from "@esitai/shared/src/reader";
import { useLibrary } from "@esitai/shared/src/use-library";
import {
  subjects,
  catalogue,
  swatches,
  learningOverview,
} from "@esitai/shared/src/library";
import { gameDrawing, vista } from "@esitai/shared/src/studio-art";
import { games, palette, puzzle, rounds } from "@esitai/shared/src/games";
import { useGames } from "@esitai/shared/src/use-games";
import { LabBoundary } from "@esitai/shared/src/lab-boundary";
import { BannerFill } from "./surface";
import { grades } from "@esitai/shared/src/curriculum";
import { renk } from "./theme";
import { AnswerKey } from "./answer-key";
import { topicItem, useQuizHelp } from "@esitai/shared/src/use-quiz-help";
import { client } from "./account";

const quizApi =
  process.env.EXPO_PUBLIC_API_URL ??
  (__DEV__
    ? Platform.OS === "android"
      ? "http://10.0.2.2:8100"
      : "http://127.0.0.1:8100"
    : undefined);

const gl = !!requireOptionalNativeModule("ExpoGL");
type Shelf = ReturnType<typeof useLibrary>;
type Props = { s: App; r: Reader };
const ink = renk.ink,
  pine = renk.teal;
function style(r: Reader) {
  const font = (size: number, bold = false, color = ink) => ({
    fontSize: size * (r.large ? 1.2 : 1),
    fontWeight: bold ? ("800" as const) : ("500" as const),
    color: r.contrast && color === ink ? "black" : color,
    lineHeight: Math.ceil(
      size * (r.large ? 1.2 : 1) * (r.spacing ? 1.72 : 1.38),
    ),
  });
  const title = (label: string) => (
    <Text accessibilityRole="header" style={font(21, true)}>
      {label}
    </Text>
  );
  const button = (
    label: string,
    press: () => void,
    id: string,
    active = false,
    disabled = false,
    choice?: { index: number; count: number },
  ) => (
    <Pressable
      key={id}
      testID={id}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled, selected: active }}
      disabled={disabled}
      onPress={press}
      style={({ pressed }) => [
        c.button,
        {
          minHeight: r.targets ? 58 : 46,
          borderColor: r.contrast ? "black" : active ? pine : "#b2c7d4",
          backgroundColor: active ? (r.contrast ? "#ffe866" : pine) : "white",
          opacity: disabled ? 0.55 : pressed ? 0.75 : 1,
          ...(choice
            ? {
                borderTopWidth: 5,
                borderTopColor: palette[choice.index],
                width: choice.count === 3 ? ("28%" as const) : ("44%" as const),
                flexGrow: 1,
              }
            : {}),
        },
      ]}
    >
      <Text
        style={[
          font(14, true, active && !r.contrast ? "white" : ink),
          { textAlign: "center" },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
  return { font, title, button };
}
export function Overview({
  s,
  r,
  prefs,
  shelf,
  teacher,
  progress,
  part = "all",
}: {
  prefs?: Preferences | null;
  shelf: Shelf;
  teacher: boolean;
  progress: boolean;
  // The student home shows the hero card at the top and Keşfet further down.
  part?: "all" | "hero" | "explore";
} & Props) {
  const { font, title, button } = style(r);
  const { width, fontScale } = useWindowDimensions();
  const { nextIndex, done } = view(s),
    o = learningOverview(s.practice, s.scores, nextIndex, prefs, shelf.grade);
  const scoped = shelf.grade !== undefined && o.gradeTotal > 0;
  const tally = scoped
    ? o.inGrade + " / " + o.gradeTotal + " konu"
    : o.count + " / " + catalogue.length + " konu";
  const isNew = !o.next && !done && !s.practice.recent;
  // The chosen grade may have no topics yet; then the nearest grade is suggested.
  const otherGrade =
    !!o.next && shelf.grade !== undefined && o.next.level !== shelf.grade;
  const l = studyLesson(Math.max(0, nextIndex), r, prefs);
  const illustration = !r.lite && !r.focus && !r.large && fontScale <= 1.15;
  const stacked = r.large || fontScale > 1.15 || width < 350;
  if (progress)
    return (
      <View style={c.box}>
        {title(teacher ? "Önizleme özeti" : "Çalışma özeti")}
        <Text style={font(16, true, pine)}>
          {tally} · %{scoped ? o.gradePercentage : o.percentage}
        </Text>
        {shelf.courses.map(({ subject: i }) => {
          const name = subjects[i];
          const list = catalogue.filter(
            (t) => t.subject === i && t.level === shelf.viewing,
          );
          return (
            <View key={name} style={c.row}>
              <Text style={[font(15), { flex: 1 }]}>{name}</Text>
              <Text style={font(15, true)}>
                {list.filter((t) => o.finished[t.id] !== undefined).length} /{" "}
                {list.length}
              </Text>
            </View>
          );
        })}
        <Text style={font(14)}>
          Doğru yanıt ·{" "}
          {o.questions ? o.earned + " / " + o.questions : "Henüz yok"}
        </Text>
        <Text style={font(14)}>
          Oyun rekorları ·{" "}
          {Object.values(s.practice.games).reduce((a, b) => a + b, 0)} /{" "}
          {rounds * games.length} tur
        </Text>
        {button("Kütüphaneyi aç", () => s.go("library"), "all-topics", true)}
      </View>
    );
  return (
    <>
      {part !== "explore" && (
        <View style={c.hero}>
          <BannerFill contrast={r.contrast} />
          <View style={c.row}>
            <BookOpen size={16} color="#a5f3e0" />
            <Text
              style={[
                font(12, true, "#a5f3e0"),
                { letterSpacing: 1.1, flexShrink: 1 },
              ]}
            >
              {teacher
                ? "DERS ÖNİZLEME"
                : isNew
                  ? "İLK ADIM"
                  : o.pending
                    ? "KALDIĞIN YER"
                    : otherGrade
                      ? "ÖNERİLEN KONU"
                      : "SIRADAKİ KONU"}
            </Text>
          </View>
          <Text style={[font(24, true, "white"), { letterSpacing: -0.8 }]}>
            {o.next?.title ?? (isNew ? "Kesirlerle tanış" : l.title)}
          </Text>
          <Text
            style={[
              font(14, false, "#e3f8fb"),
              { maxWidth: illustration ? "56%" : "100%" },
            ]}
          >
            {o.next ? subjects[o.next.subject] : "Matematik"} ·{" "}
            {o.next ? o.next.level + ". sınıf · " : ""}
            {o.next?.minutes ?? l.minutes} dk ·{" "}
            {o.next?.questions.length ?? l.questions.length} soru
          </Text>
          {otherGrade && !o.pending && (
            <Text
              style={[
                font(13, false, "#e3f8fb"),
                { maxWidth: illustration ? "56%" : "100%" },
              ]}
            >
              {shelf.grade}. sınıf konuları hazırlanıyor, yakın sınıftan bir
              konu seçtik.
            </Text>
          )}
          <Pressable
            accessibilityRole="button"
            testID="continue-lesson"
            style={[
              c.cta,
              {
                minHeight: r.targets ? 58 : 47,
                maxWidth: illustration ? "56%" : "100%",
              },
            ]}
            onPress={() => {
              if (o.next) {
                s.go("library");
                shelf.open(o.next.id);
              } else s.open(Math.max(0, nextIndex));
            }}
          >
            <Text style={[font(15, true), { flexShrink: 1 }]}>
              {isNew
                ? "Derse başla"
                : nextIndex < 0 && !o.next
                  ? "Tekrarla"
                  : o.pending || s.practice.recent || done
                    ? "Devam et"
                    : "Derse başla"}
            </Text>
            <ArrowRight size={17} color={ink} />
          </Pressable>
          {illustration && (
            <View
              pointerEvents="none"
              style={{
                position: "absolute",
                bottom: 6,
                right: 0,
                width: "46%",
                maxWidth: 225,
                aspectRatio: 1.59,
              }}
            >
              <SvgXml width="100%" height="100%" xml={vista} />
            </View>
          )}
        </View>
      )}
      {part !== "hero" && (
        <>
          <View style={[c.row, { justifyContent: "space-between" }]}>
            <Text style={font(19, true)}>
              {teacher ? "Öğretim araçları" : "Keşfet"}
            </Text>
            <Text style={font(13, true, pine)}>{tally}</Text>
          </View>
          <View
            style={[
              c.row,
              {
                alignItems: "stretch",
                flexDirection: stacked ? "column" : "row",
              },
            ]}
          >
            {(
              [
                ["library", "Kütüphane", covers.books, "#ffffff"],
                ["lab", "Sanal laboratuvar", covers.bench, "#ffffff"],
                ["games", "Oyun odası", covers.orbit, "#ffffff"],
              ] as const
            ).map(([id, label, art, bg]) => (
              <Pressable
                key={id}
                accessibilityRole="button"
                accessibilityLabel={label}
                testID={"explore-" + id}
                onPress={() => {
                  if (id === "library") shelf.back();
                  s.go(id);
                }}
                style={({ pressed }) => [
                  c.tile,
                  {
                    backgroundColor: bg,
                    opacity: pressed ? 0.72 : 1,
                    flexDirection: stacked ? "row" : "column",
                    borderWidth: r.contrast ? 2 : 0,
                  },
                  !stacked && { flex: 1 },
                ]}
              >
                {!r.lite && !r.focus && (
                  <Image
                    source={art}
                    style={{
                      width: stacked ? 90 : "100%",
                      height: stacked ? 77 : 71,
                    }}
                  />
                )}
                <Text
                  style={[
                    font(13, true),
                    {
                      textAlign: "center",
                      flexShrink: 1,
                      paddingHorizontal: 3,
                      paddingBottom: stacked ? 0 : 10,
                      paddingTop: r.lite || r.focus ? 8 : 0,
                    },
                  ]}
                >
                  {label}
                </Text>
              </Pressable>
            ))}
          </View>
        </>
      )}
    </>
  );
}
export function Library({
  s,
  r,
  m,
  teacher = false,
}: Props & { m: Shelf; teacher?: boolean }) {
  const { t, index: i, question: q } = m,
    { font, title, button } = style(r);
  const help = useQuizHelp(
    client,
    quizApi,
    topicItem(t, i),
    m.grade ?? t?.level ?? 5,
  );
  const note = (text: string) => (
    <Text accessibilityLiveRegion="polite" style={font(14, false, "#5b6b66")}>
      {text}
    </Text>
  );
  const helper = () => {
    if (!help.signedIn) return note("Yapay zekâ yardımcısı için giriş yap.");
    if (!help.rule) return null;
    if (help.rule.help === "yok")
      return note(
        "Öğretmenin bu testlerde yapay zekâ yardımını kapattı. Kendine güven!",
      );
    return (
      <View style={{ gap: 8 }}>
        {help.hints.map((text, n) => (
          <View key={n} style={c.hint}>
            <Text style={font(15, false, "#3d3200")}>
              {n + 1 + ". ipucu · " + text}
            </Text>
          </View>
        ))}
        {!!help.explanation && (
          <View style={c.hint}>
            <Text style={font(15, false, "#3d3200")}>{help.explanation}</Text>
          </View>
        )}
        {!!help.closedText && note(help.closedText)}
        {!!help.problem && note(help.problem)}
        {!m.review &&
          help.canHint &&
          button(
            help.busy
              ? "Düşünüyor…"
              : (help.hints.length ? "Bir ipucu daha" : "İpucu iste") +
                  " (" +
                  help.left +
                  " hak)",
            help.hint,
            "topic-hint",
            false,
            help.busy,
          )}
        {m.review &&
          m.row[i] !== undefined &&
          help.canExplain &&
          button(
            help.busy ? "Düşünüyor…" : "Yapay zekâ ile açıkla",
            () => help.explain(m.row[i]),
            "topic-explain",
            false,
            help.busy,
          )}
      </View>
    );
  };
  // Courses the learner folded away on this screen.
  const [folded, fold] = useState<number[]>([]);
  const [gradeOpen, pickGrade] = useState(false);
  const filled = (g: number) => catalogue.some((t) => t.level === g);
  const hasTopics = filled(m.viewing);
  const nearest =
    [...grades]
      .filter(filled)
      .sort((a, b) => Math.abs(a - m.viewing) - Math.abs(b - m.viewing))[0] ??
    5;
  useEffect(() => {
    if (!t) return;
    const listener = BackHandler.addEventListener("hardwareBackPress", () => {
      m.back();
      return true;
    });
    return () => listener.remove();
  }, [t, m.back]);
  if (t)
    return (
      <>
        {button("Konulara dön", m.back, "topics-back")}
        <View style={c.box}>
          <Text style={font(14, true, pine)}>
            {subjects[t.subject]} · {t.title}
          </Text>
          {!m.testing ? (
            <>
              {title(t.title)}
              <Text style={font(17)}>{t.intro}</Text>
              <View style={c.tip}>
                <Text style={font(15, true)}>Bir örnek</Text>
                <Text style={font(16)}>{t.example}</Text>
              </View>
              {teacher ? (
                <AnswerKey questions={t.questions} large={r.large} />
              ) : (
                button(
                  m.complete
                    ? "Tekrar çöz"
                    : m.row.length
                      ? "Teste devam et"
                      : "Teste başla",
                  m.begin,
                  "topic-begin",
                  true,
                )
              )}
            </>
          ) : q ? (
            <>
              <Text style={font(14)}>
                Soru {i + 1} / {t.questions.length}
              </Text>
              {title(q.prompt)}
              {q.options.map((o, j) =>
                button(
                  "ABC"[j] + "   " + o,
                  () => m.answer(j),
                  "topic-choice-" + j,
                  m.review && q.correct === j,
                  m.review,
                ),
              )}
              {helper()}
              {m.review && (
                <>
                  <Text accessibilityLiveRegion="polite" style={font(16)}>
                    {m.row[i] === q.correct
                      ? "Doğru! "
                      : "Doğru yanıt " + q.options[q.correct] + ". "}
                    {q.why}
                  </Text>
                  {button(
                    m.complete ? "Sonucu gör" : "Sonraki soru",
                    m.advance,
                    "topic-next",
                    true,
                  )}
                </>
              )}
            </>
          ) : (
            <>
              {title(m.result + " / " + t.questions.length + " doğru")}
              {button("Kütüphaneye dön", m.back, "topic-done", true)}
              {button("Konuyu tekrar aç", () => m.open(t.id), "topic-again")}
            </>
          )}
        </View>
      </>
    );
  return (
    <>
      {title("Kütüphane")}
      <View style={[c.row, { gap: 8 }]}>
        <View style={[c.row, c.input, { flex: 1 }]}>
          <Search size={20} color="#496275" />
          <TextInput
            style={[font(16), { flex: 1, minHeight: 48 }]}
            accessibilityLabel="Konu ara"
            testID="search-topic"
            value={m.query}
            onChangeText={m.search}
            placeholderTextColor="#52697a"
            placeholder="Konu ara"
          />
        </View>
        <Pressable
          testID="library-grade"
          accessibilityRole="button"
          accessibilityLabel={
            m.viewing +
            ". sınıf" +
            (m.grade === m.viewing ? ", benim sınıfım" : "") +
            ", sınıfı değiştir"
          }
          onPress={() => pickGrade(true)}
          style={({ pressed }) => [
            c.row,
            {
              minHeight: 50,
              gap: 2,
              paddingHorizontal: 12,
              borderRadius: 14,
              backgroundColor: "#e1f6ed",
              opacity: pressed ? 0.75 : 1,
            },
          ]}
        >
          <Text style={font(15, true, pine)}>{m.viewing}. sınıf</Text>
          <ChevronDown size={18} color={pine} />
        </Pressable>
      </View>
      <GradeSheet
        r={r}
        visible={gradeOpen}
        title="Hangi sınıfın konularına bakalım?"
        current={m.viewing}
        mine={m.grade}
        prefix="grade-"
        choose={m.browse}
        close={() => pickGrade(false)}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: -4, flexGrow: 0 }}
        contentContainerStyle={[c.row, { gap: 8, paddingHorizontal: 4 }]}
      >
        {[-1, ...m.gradeSubjects].map((i) =>
          button(
            i < 0 ? "Tüm dersler" : subjects[i],
            () => m.setFilter(i),
            "filter-" + (i + 1),
            m.filter === i,
          ),
        )}
        {button(
          "Kaydettiklerim",
          () => m.toggle(!m.saved),
          "bookmarks",
          m.saved,
        )}
      </ScrollView>
      {!m.sections.length &&
        button("Tüm konuları göster", m.reset, "reset-search")}
      {!m.narrowed && !hasTopics && (
        <View
          style={[
            c.box,
            { backgroundColor: "#f1faf7", gap: 10, alignItems: "flex-start" },
          ]}
        >
          <Text style={font(17, true)}>
            {m.viewing}. sınıf konuları hazırlanıyor
          </Text>
          <Text style={font(15)}>
            Şimdilik {nearest}. sınıfın konularına göz atabilirsin.
          </Text>
          {button(
            nearest + ". sınıfa geç",
            () => m.browse(nearest),
            "grade-nearest",
            true,
          )}
        </View>
      )}
      {m.sections.map((course) => {
        const ready = course.units
            .map((unit, n) => ({ unit, n }))
            .filter(({ unit }) => unit.items.length),
          soon = course.units
            .map((unit, n) => ({ unit, n }))
            .filter(({ unit }) => !unit.items.length),
          count = ready.reduce((a, { unit }) => a + unit.items.length, 0),
          closed = folded.includes(course.subject),
          Chevron = closed ? ChevronRight : ChevronDown,
          [wash, tone] = swatches[course.subject],
          Icon = subjectIcons[course.subject] ?? BookOpen;
        if (!count)
          return (
            <View
              key={course.subject}
              testID={"course-soon-" + course.subject}
              style={[c.box, c.row, { gap: 12, padding: 14 }]}
            >
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 13,
                  backgroundColor: wash,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={22} color={tone} />
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={font(16, true)}>{subjects[course.subject]}</Text>
                <Text style={font(14, false, "#52697a")}>
                  Yakında · {course.units.length} ünite
                </Text>
                <Text numberOfLines={2} style={font(13, false, "#7a8b95")}>
                  {course.units.map((u) => u.title).join(" · ")}
                </Text>
              </View>
            </View>
          );
        return (
          <View key={course.subject} style={{ gap: 10 }}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: !closed }}
              accessibilityLabel={
                subjects[course.subject] + ", " + count + " konu"
              }
              testID={"course-toggle-" + course.subject}
              style={[c.row, { minHeight: 48, gap: 10 }]}
              onPress={() =>
                fold((f) =>
                  closed
                    ? f.filter((x) => x !== course.subject)
                    : [...f, course.subject],
                )
              }
            >
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 11,
                  backgroundColor: wash,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={19} color={tone} />
              </View>
              <Text
                accessibilityRole="header"
                style={[font(18, true), { flex: 1 }]}
              >
                {subjects[course.subject]}
              </Text>
              <Text style={font(14, false, "#52697a")}>{count} konu</Text>
              <Chevron size={20} color="#52697a" />
            </Pressable>
            {!closed &&
              ready.map(({ unit, n }) => (
                <View key={unit.id} style={{ gap: 8 }}>
                  <Text accessibilityRole="header" style={font(16, true)}>
                    <Text style={font(13, true, "#52697a")}>
                      {"ÜNİTE " + (n + 1) + "  "}
                    </Text>
                    {unit.title}
                  </Text>
                  {unit.items.map((item) => {
                    const pinned = s.practice.bookmarks.includes(item.id),
                      score = m.finished[item.id],
                      name =
                        item.core >= 0
                          ? studyLesson(item.core, r).title
                          : item.title;
                    return (
                      <View
                        key={item.id}
                        style={[c.row, c.box, { padding: 12 }]}
                      >
                        <Pressable
                          style={{ flex: 1, gap: 4 }}
                          accessibilityRole="button"
                          testID={"topic-" + item.id}
                          onPress={() => m.open(item.id)}
                        >
                          <Text style={font(17, true)}>{name}</Text>
                          <Text style={font(14)}>
                            {item.minutes} dk ·{" "}
                            {score === undefined
                              ? (
                                  s.practice.drafts[item.id] ??
                                  s.answers[item.id]
                                )?.length
                                ? "Devam et"
                                : item.length + " soru"
                              : score + "/" + item.length + " doğru"}
                          </Text>
                        </Pressable>
                        <Pressable
                          style={{
                            width: 46,
                            height: 46,
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                          accessibilityRole="button"
                          accessibilityState={{ selected: pinned }}
                          accessibilityLabel={name + " kaydet"}
                          onPress={() => m.bookmark(item.id)}
                        >
                          <Bookmark
                            color={pine}
                            fill={pinned ? pine : "none"}
                          />
                        </Pressable>
                      </View>
                    );
                  })}
                </View>
              ))}
            {!closed && soon.length > 0 && (
              <Text
                style={[
                  font(14, false, "#52697a"),
                  {
                    backgroundColor: "#eef1ee",
                    padding: 10,
                    borderRadius: 12,
                  },
                ]}
              >
                <Text style={font(14, true, "#52697a")}>{"Yakında: "}</Text>
                {soon.map(({ unit }) => unit.title).join(", ")}
              </Text>
            )}
          </View>
        );
      })}
    </>
  );
}
// 1–8 as an even 4×2 grid; shared by the first-run card and the grade sheet.
function GradeGrid({
  r,
  current,
  mine,
  choose,
  prefix,
}: {
  r: Reader;
  current?: number;
  mine?: number;
  choose: (n: number) => void;
  prefix: string;
}) {
  const { font } = style(r);
  return (
    <View
      style={{
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        rowGap: 14,
      }}
    >
      {grades.map((g) => {
        const active = current === g;
        return (
          <Pressable
            key={g}
            testID={prefix + g}
            accessibilityRole="button"
            accessibilityLabel={g + ". sınıf" + (mine === g ? ", benim" : "")}
            accessibilityState={{ selected: active }}
            onPress={() => choose(g)}
            style={({ pressed }) => ({
              width: "21%",
              aspectRatio: 1,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 999,
              borderWidth: active ? 0 : 1.5,
              borderColor: r.contrast ? "black" : active ? pine : "#c9d6dd",
              backgroundColor: active
                ? r.contrast
                  ? "#ffe866"
                  : pine
                : "white",
              opacity: pressed ? 0.75 : 1,
            })}
          >
            <Text style={font(20, true, active && !r.contrast ? "white" : ink)}>
              {g}
            </Text>
            <Text
              style={font(12, false, active && !r.contrast ? "white" : ink)}
            >
              {mine === g ? "Benim" : "sınıf"}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
export function GradePicker({
  r,
  current,
  choose,
}: {
  r: Reader;
  current?: number;
  choose: (n: number) => void;
}) {
  const { font, title } = style(r);
  return (
    <View style={[c.box, { backgroundColor: "#f1faf7" }]}>
      {title("Kaçıncı sınıftasın?")}
      <Text style={font(15)}>
        Derslerini ve konularını sınıfına göre gösterelim.
      </Text>
      <GradeGrid r={r} current={current} choose={choose} prefix="pick-grade-" />
    </View>
  );
}
// Centered dialog for changing grade; closes on choice or on a tap outside.
export function GradeSheet({
  r,
  visible,
  title,
  current,
  mine,
  choose,
  close,
  prefix = "pick-grade-",
}: {
  r: Reader;
  visible: boolean;
  title: string;
  current?: number;
  mine?: number;
  choose: (n: number) => void;
  close: () => void;
  prefix?: string;
}) {
  const { font } = style(r);
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={close}
    >
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <Pressable
          testID={prefix + "cancel"}
          accessibilityLabel="Kapat"
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: "rgba(10,30,28,0.5)" },
          ]}
          onPress={close}
        />
        <View
          accessibilityViewIsModal
          style={{
            width: "100%",
            maxWidth: 380,
            backgroundColor: "white",
            borderRadius: 26,
            padding: 22,
            gap: 18,
            boxShadow: "0 12px 32px rgba(10,30,28,0.25)",
          }}
        >
          <View style={[c.row, { justifyContent: "space-between" }]}>
            <Text
              accessibilityRole="header"
              style={[font(19, true), { flex: 1 }]}
            >
              {title}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Kapat"
              onPress={close}
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#eef2f0",
              }}
            >
              <X size={20} color={ink} />
            </Pressable>
          </View>
          <GradeGrid
            r={r}
            current={current}
            mine={mine}
            prefix={prefix}
            choose={(n) => {
              choose(n);
              close();
            }}
          />
        </View>
      </View>
    </Modal>
  );
}
// Icons in the order of `subjects` in the shared library.
const subjectIcons = [
  Calculator,
  Leaf,
  BookOpen,
  Languages,
  Landmark,
  Code,
  Sun,
  Flag,
];
export function CourseCards({
  s,
  r,
  shelf,
  change,
}: Props & { shelf: Shelf; change: () => void }) {
  const { font } = style(r);
  return (
    <>
      <View
        style={[c.row, { flexWrap: "wrap", justifyContent: "space-between" }]}
      >
        <Text accessibilityRole="header" style={font(19, true)}>
          Derslerim
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            shelf.viewing +
            ". sınıf, " +
            (shelf.fromProfile ? "profilde değiştir" : "sınıfı değiştir")
          }
          testID="change-grade"
          style={({ pressed }) => [
            c.row,
            {
              minHeight: 44,
              gap: 4,
              paddingHorizontal: 14,
              borderRadius: 22,
              backgroundColor: "#e1f6ed",
              opacity: pressed ? 0.75 : 1,
            },
          ]}
          onPress={change}
        >
          <Text style={font(15, true, pine)}>{shelf.viewing}. sınıf</Text>
          <ChevronDown size={18} color={pine} />
        </Pressable>
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
        {shelf.courses.map((course) => {
          const items = course.units.flatMap((u) => u.items);
          const done = items.filter(
            (t) => shelf.finished[t.id] !== undefined,
          ).length;
          const [wash, tone] = swatches[course.subject];
          const Icon = subjectIcons[course.subject] ?? BookOpen;
          return (
            <Pressable
              key={course.subject}
              accessibilityRole="button"
              accessibilityLabel={
                subjects[course.subject] +
                (items.length
                  ? ", " + done + " / " + items.length + " konu"
                  : ", konular hazırlanıyor")
              }
              testID={"course-" + course.subject}
              style={({ pressed }) => [
                c.box,
                {
                  width: "47%",
                  flexGrow: 1,
                  padding: 14,
                  gap: 8,
                  opacity: pressed ? 0.75 : items.length ? 1 : 0.6,
                },
              ]}
              onPress={() => {
                shelf.openCourse(course.subject);
                s.go("library");
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: wash,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={21} color={tone} />
              </View>
              <Text numberOfLines={1} style={font(16, true)}>
                {subjects[course.subject]}
              </Text>
              {items.length ? (
                <>
                  <View
                    style={{
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: "#e6ece9",
                      overflow: "hidden",
                    }}
                  >
                    <View
                      style={{
                        height: 6,
                        width: (done / items.length) * 100 + "%",
                        backgroundColor: tone,
                      }}
                    />
                  </View>
                  <Text style={font(13, false, "#52697a")}>
                    {done} / {items.length} konu
                  </Text>
                </>
              ) : (
                <Text style={font(13, false, "#52697a")}>Hazırlanıyor</Text>
              )}
            </Pressable>
          );
        })}
      </View>
    </>
  );
}
export function Games({ s, r, top }: Props & { top: () => void }) {
  const m = useGames(s, top),
    { font, title, button } = style(r),
    { info, board: b } = m;
  const [flat, preferFlat] = useState(false);
  const [reduced, reduce] = useState(true);
  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(reduce);
    const listener = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      reduce,
    );
    return () => listener.remove();
  }, []);
  useEffect(() => {
    if (!b) return;
    const listener = BackHandler.addEventListener("hardwareBackPress", () => {
      m.back();
      return true;
    });
    return () => listener.remove();
  }, [m.game]);
  if (!info || !b)
    return (
      <>
        {title("Oyun odası")}
        <Text style={font(15)}>
          Her oyunda {rounds} tur var. Süre sınırı yok.
        </Text>
        {games.map((g) => (
          <Pressable
            key={g.id}
            testID={"play-" + g.id}
            accessibilityRole="button"
            accessibilityLabel={g.title}
            style={[c.box, { padding: 0, overflow: "hidden", gap: 0 }]}
            onPress={() => m.play(g.id)}
          >
            <View style={{ width: "100%", aspectRatio: 1.79 }}>
              {!r.lite ? (
                <Image
                  source={covers[g.id]}
                  style={{ width: "100%", height: "100%" }}
                />
              ) : (
                <SvgXml
                  xml={gameDrawing({
                    game: g.id,
                    position: 12,
                    pick: -1,
                    blocks: [2, 4, 3, 1],
                    stage: puzzle(0, 2),
                    won: false,
                  })}
                  width="100%"
                  height="100%"
                />
              )}
            </View>
            <View style={{ padding: 17, gap: 6 }}>
              <Text
                style={[
                  font(13, true, g.color),
                  {
                    alignSelf: "flex-start",
                    paddingHorizontal: 10,
                    paddingVertical: 5,
                    backgroundColor: g.tint,
                    borderRadius: 10,
                  },
                ]}
              >
                {g.skill}
              </Text>
              {title(g.title)}
              <Text style={font(15)}>{g.intro}</Text>
              <Text style={font(14, true, pine)}>
                {s.practice.games[g.id]
                  ? "En iyi tur " + s.practice.games[g.id] + " / " + rounds
                  : "Oyuna başla →"}
              </Text>
            </View>
          </Pressable>
        ))}
        <Text style={font(14)}>
          En iyi turların bu cihazda saklanır. Hafif görünümde oyunlar 2D
          açılır.
        </Text>
      </>
    );
  const fallback = <SvgXml xml={gameDrawing(b)} width="100%" height="100%" />;
  return (
    <>
      <View style={c.row}>
        <Pressable
          testID="game-back"
          accessibilityRole="button"
          accessibilityLabel="Oyunlara dön"
          style={[c.button, { flexGrow: 0 }]}
          onPress={m.back}
        >
          <ArrowLeft size={20} color={pine} />
        </Pressable>
        <Text style={[font(18, true), { flex: 1 }]}>{info.title}</Text>
        <Text style={font(14, true)}>
          {m.level + 1} / {rounds}
        </Text>
      </View>
      <View style={c.game} accessible={false}>
        {r.lite || !gl || flat ? (
          fallback
        ) : (
          <LabBoundary onFailure={() => preferFlat(true)} fallback={fallback}>
            <Canvas
              preview={fallback}
              board={b}
              reduced={reduced}
              choose={m.choose}
              route={m.route}
              visit={m.visit}
            />
          </LabBoundary>
        )}
      </View>
      {!r.lite && gl && (
        <View style={c.row}>
          {button(
            flat ? "3D görünüm" : "2D görünüm",
            () => preferFlat(!flat),
            "game-view",
          )}
          {!flat && (
            <Text style={[font(13), { flex: 1 }]}>
              {
                {
                  robot: "Komut eklemek için komşu kareye dokun.",
                  orbit: "Yanıtını seçmek için geçide dokun.",
                  cubes: "Küp eklemek için kuleye dokun.",
                }[b.game]
              }
            </Text>
          )}
        </View>
      )}
      <View style={c.box}>
        {title(m.prompt)}
        <Text style={font(15)}>{m.detail}</Text>
        {b.game === "robot" && (
          <Text style={font(14)}>
            Robot {Math.floor(b.position / 4) + 1}. satır,{" "}
            {(b.position % 4) + 1}. sütunda. Hedef üst sırada {b.stage.goal + 1}
            . sütun.{" "}
            {r.descriptions &&
              "Kayalar (satır, sütun) " +
                b.stage.rocks
                  .map((n) => [Math.floor(n / 4) + 1, (n % 4) + 1].join(","))
                  .join(" · ")}
          </Text>
        )}
        <View style={[c.row, { flexWrap: "wrap" }]}>
          {m.choices.map((text, i) =>
            button(
              text,
              () => m.choose(i),
              "choice-" + i,
              b.pick === i,
              m.won || m.moving || (b.game === "robot" && m.steps.length >= 12),
              { index: i, count: m.choices.length },
            ),
          )}
        </View>
        {!!m.note && (
          <Text
            accessibilityLiveRegion="polite"
            style={[font(15, true, pine), c.tip]}
          >
            {m.note}
          </Text>
        )}
        {m.won ? (
          button(
            m.final ? "Yeniden oyna" : "Sonraki tur",
            m.next,
            "game-next",
            true,
          )
        ) : (
          <>
            {b.game !== "orbit" &&
              button(
                b.game === "robot" ? "Çalıştır" : "Kontrol et",
                m.run,
                "game-run",
                true,
                m.moving || (b.game === "robot" && !m.steps.length),
              )}
            <View style={[c.row, { flexWrap: "wrap" }]}>
              {b.game === "robot" &&
                button(
                  "Geri al",
                  m.undo,
                  "game-undo",
                  false,
                  m.moving || !m.steps.length,
                )}
              {button("Sıfırla", m.reset, "game-reset")}
              {button(m.hint ? "Gizle" : "Çözümü gör", m.toggle, "game-hint")}
            </View>
            {m.hint && (
              <Text style={[font(16, true), c.tip]}>{m.solution}</Text>
            )}
          </>
        )}
      </View>
    </>
  );
}
const c = StyleSheet.create({
  box: {
    padding: 16,
    borderRadius: 20,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#dce6ec",
    boxShadow: "0 6px 16px rgba(30,50,90,0.06)",
    gap: 12,
  },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  input: {
    paddingHorizontal: 13,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#98b1c2",
    borderRadius: 14,
  },
  button: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 13,
    minWidth: 46,
    minHeight: 46,
    maxWidth: "100%",
  },
  tip: { padding: 14, gap: 6, backgroundColor: "#e1f6ed", borderRadius: 13 },
  hint: {
    padding: 12,
    backgroundColor: "#fff7dc",
    borderColor: "#f2d98b",
    borderWidth: 1,
    borderRadius: 13,
  },
  hero: {
    borderRadius: 23,
    overflow: "hidden",
    padding: 20,
    gap: 12,
    backgroundColor: "#12394c",
  },
  cta: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 13,
    paddingVertical: 10,
    backgroundColor: "#ffd16a",
    borderRadius: 14,
  },
  tile: {
    overflow: "hidden",
    boxShadow: "0 4px 13px rgba(42,53,97,0.09)",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "flex-start",
    gap: 9,
    minHeight: 48,
  },
  game: {
    width: "100%",
    aspectRatio: 1.75,
    borderRadius: 19,
    overflow: "hidden",
    backgroundColor: "#172b48",
  },
});
