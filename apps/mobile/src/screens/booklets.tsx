import { Text } from "./type";
import { useState } from "react";
import {
  View,
  TextInput,
  Image,
  Platform,
  Pressable,
  StyleSheet,
} from "react-native";
import Storage from "expo-sqlite/kv-store";
import { File, Paths } from "expo-file-system";
import { shareAsync } from "expo-sharing";
import { launchImageLibraryAsync } from "expo-image-picker";
import { manipulateAsync, SaveFormat } from "expo-image-manipulator";
import {
  useDesk,
  useReview,
  type DeskProps,
  type Desk,
  reasons,
} from "@esitai/shared/src/use-books";
import {
  exercises,
  type Book,
  codeOf,
  summary,
  outcome,
  notes,
} from "@esitai/shared/src/booklets";
import { curriculum, skills } from "@esitai/shared/src/knowledge";
import { client } from "./account";
import { renk } from "./theme";
const device = {
  getItem: (key: string) => Storage.getItem(key),
  setItem: (key: string, data: string) => Storage.setItem(key, data),
  api:
    process.env.EXPO_PUBLIC_API_URL ??
    (__DEV__
      ? Platform.OS === "android"
        ? "http://10.0.2.2:8100"
        : "http://127.0.0.1:8100"
      : undefined),
  async pdf(book: Book) {
    const { bookletPDF } = await import("@esitai/shared/src/book-pdf");
    const file = new File(Paths.cache, "EsitAI-" + codeOf(book) + ".pdf");
    file.write(await bookletPDF(book));
    await shareAsync(file.uri, {
      mimeType: "application/pdf",
      UTI: "com.adobe.pdf",
    });
  },
};
async function pick() {
  const value = await launchImageLibraryAsync({ mediaTypes: ["images"] });
  if (value.canceled) return null;
  const img = value.assets[0];
  const resize = img.width > img.height ? { width: 1900 } : { height: 1900 };
  const result = await manipulateAsync(
    img.uri,
    Math.max(img.width, img.height) > 1900 ? [{ resize }] : [],
    { format: SaveFormat.JPEG, compress: 0.85, base64: true },
  );
  if (!result.base64) throw Error();
  return result.base64;
}
const pine = renk.pine;
type Props = DeskProps & { large: boolean };
function ui(large: boolean) {
  const size = { fontSize: large ? 18 : 15 };
  function b(
    id: string,
    label: string,
    run: () => void,
    selected = false,
    disabled = false,
  ) {
    return (
      <Pressable
        testID={"book-" + id}
        key={id}
        accessibilityRole="button"
        accessibilityState={{ selected, disabled }}
        disabled={disabled}
        onPress={run}
        style={[
          s.button,
          selected && { backgroundColor: pine },
          disabled && { opacity: 0.45 },
        ]}
      >
        <Text
          style={[
            size,
            { fontWeight: "700", color: selected ? "white" : pine },
          ]}
        >
          {label}
        </Text>
      </Pressable>
    );
  }
  function p(label: string, strong = false) {
    return (
      <Text
        style={[size, { color: "#173731", fontWeight: strong ? "800" : "500" }]}
      >
        {label}
      </Text>
    );
  }
  return { p, b, size };
}
export function Booklets(props: Props) {
  const [open, show] = useState(false);
  return (
    <View style={s.stack}>
      {ui(props.large).b(
        "open",
        "Çalışma kitapçıkları",
        () => show(!open),
        open,
      )}
      {open && <Panel {...props} />}
    </View>
  );
}
function Panel(props: Props) {
  const m = useDesk(props, client, device);
  const { p, b, size } = ui(props.large);
  const { draft, book, current, latest } = m;
  const [preview, show] = useState(false);
  const [day, select] = useState(-1);
  const [adding, add] = useState(false);
  return (
    <View style={s.stack}>
      {p("Öğrenci seç", true)}
      <View style={s.row}>
        {m.list.map((item, i) =>
          b(
            "select-" + i,
            item.name +
              " · " +
              (item.paper ? "Kâğıt" : "Sınıf") +
              " · " +
              item.id.slice(0, 4),
            () => {
              m.choose(item.id);
              show(false);
              select(-1);
            },
            current?.id === item.id,
            m.busy,
          ),
        )}
      </View>
      {b("add", "Hesabı olmayan öğrenci ekle", () => add(!adding))}
      {adding && (
        <>
          <TextInput
            testID="book-alias"
            accessibilityLabel="Öğrenci takma adı"
            placeholder="Takma ad"
            maxLength={32}
            value={m.alias}
            style={[s.button, size]}
            onChangeText={m.name}
          />
          {b(
            "create",
            "Kayıt aç",
            () => {
              void m.add();
              show(false);
              add(false);
            },
            true,
            m.busy || !m.alias.trim(),
          )}
        </>
      )}
      {b("reload", "Kitapçıkları yenile", m.refresh, false, m.busy)}
      {!!m.message && p(m.message)}
      {current && draft && (
        <>
          {latest && (
            <View style={s.banner}>
              {p(outcome(latest), true)}
              {p(summary(latest))}
            </View>
          )}
          {book ? (
            <>
              <View style={s.banner}>
                {p("ONAYLANDI · " + codeOf(book), true)}
                {p(book.week + ". hafta · " + current.name, true)}
                {p(summary(book))}
                {b("pdf", "PDF paylaş", m.pdf, true, m.busy)}
              </View>
              <Review
                key={book.id}
                desk={m}
                owner={props.owner}
                book={book}
                large={props.large}
              />
            </>
          ) : (
            <>
              <View style={s.banner}>
                {p("HAFTALIK TASLAK · 2 SAYFA", true)}
                {p(draft.week + ". hafta · " + current.name, true)}
                {p(
                  (latest
                    ? "Son kitapçığa göre"
                    : current.marks
                      ? "Paylaşılan haritaya göre"
                      : "Başlangıç çalışması") + " · 3 konu, 6 soru",
                )}
              </View>
              {draft.topics.map((k, i) => (
                <View key={i} style={s.stack}>
                  {b(
                    "day-" + i,
                    i + 1 + ". gün · " + curriculum[k].name,
                    () => select(day === i ? -1 : i),
                    day === i,
                  )}
                  {day === i && (
                    <View style={s.row}>
                      {skills.map((id) =>
                        b(
                          "skill-" + id,
                          curriculum[id].name,
                          () => {
                            m.replace(i, id);
                            select(-1);
                            show(false);
                          },
                          k === id,
                        ),
                      )}
                    </View>
                  )}
                </View>
              ))}
              {b(
                "preview",
                preview ? "Önizlemeyi kapat" : "Taslağı incele",
                () => show(!preview),
              )}
              {preview && (
                <>
                  {draft.topics.map((k) => (
                    <View style={s.banner} key={k}>
                      {p(curriculum[k].name, true)}
                      {p(notes[k])}
                      {p(curriculum[k].tip)}
                    </View>
                  ))}
                  {p("Öğretmen cevap anahtarı", true)}
                  {exercises(draft).map((q, i) => (
                    <View key={i} style={s.stack}>
                      {p(i + 1 + ". " + q.prompt, true)}
                      {p(
                        q.options
                          .map(
                            (o, j) =>
                              (j === q.correct ? "✓ " : "") +
                              (j + 1) +
                              ") " +
                              o,
                          )
                          .join("    "),
                      )}
                    </View>
                  ))}
                  {b(
                    "approve",
                    "Kitapçığı onayla",
                    () => {
                      void m.approve();
                      show(false);
                    },
                    true,
                    m.busy || m.offline,
                  )}
                </>
              )}
            </>
          )}
        </>
      )}
    </View>
  );
}
function Review({
  desk,
  book,
  owner,
  large,
}: {
  desk: Desk;
  book: Book;
  owner: string;
  large: boolean;
}) {
  const r = useReview(client, desk, book, owner);
  const { p, b } = ui(large);
  return (
    <View style={s.stack}>
      {p("Yanıtları kontrol et", true)}
      {p(
        "İkinci sayfanın dört köşesi de görünsün. Fotoğrafı seçince cihazda saklarız. Okuma için sunucuya gönderilir.",
      )}
      {b("pick", "Fotoğraf seç", () => r.attach(pick), false, r.busy)}
      {!!r.photo && (
        <>
          <Image
            accessibilityLabel="Seçilen cevap sayfası"
            source={{ uri: "data:image/jpeg;base64," + r.photo }}
            style={{ width: "100%", aspectRatio: 595 / 842 }}
            resizeMode="contain"
          />
          <View style={s.row}>
            {b("scan", "Fotoğrafı oku", r.scan, true, r.busy)}
            {b(
              "remove",
              "Kaldır",
              () => r.attach(async () => ""),
              false,
              r.busy,
            )}
          </View>
        </>
      )}
      {!!r.message && p(r.message)}
      {!r.mismatch && (
        <>
          {r.questions.map((q, i) => (
            <View key={i} style={s.banner}>
              {p(i + 1 + ". " + q.prompt, true)}
              <View style={s.row}>
                {[0, 1, 2, -1].map((j) =>
                  b(
                    "row-" + i + "-" + j,
                    j < 0 ? "Boş" : j + 1 + ") " + q.options[j],
                    () => r.choose(i, j),
                    r.rows[i].choice === j,
                    r.busy,
                  ),
                )}
              </View>
              {p(
                reasons[r.rows[i].source] +
                  " · Doğru yanıt " +
                  (q.correct + 1) +
                  ") " +
                  q.options[q.correct],
              )}
            </View>
          ))}
          {p(
            r.pending
              ? r.pending + " yanıtı kontrol et."
              : r.right +
                  " doğru · " +
                  r.rows.filter((v) => v.choice === -1).length +
                  " boş",
          )}
          {b(
            "verify",
            "Sonuçları doğrula",
            r.verify,
            true,
            !!r.pending || r.busy,
          )}
        </>
      )}
    </View>
  );
}
const s = StyleSheet.create({
  stack: { gap: 11 },
  row: { flexDirection: "row", flexWrap: "wrap", gap: 7 },
  button: {
    padding: 11,
    borderRadius: 12,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
    borderColor: "#c2dcd2",
    borderWidth: 1,
    maxWidth: "100%",
  },
  banner: { gap: 9, backgroundColor: "#edf6ef", padding: 14, borderRadius: 16 },
});
