import { Text } from "./type";
import { useState } from "react";
import {
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { getDocumentAsync } from "expo-document-picker";
import { File } from "expo-file-system";
import * as Speech from "expo-speech";
import { formats, variants } from "@esitai/shared/src/materials";
import {
  useReader,
  type ReaderProps,
  type Source,
  type Voice,
} from "@esitai/shared/src/use-materials";
import { renk } from "./theme";

const pine = renk.pine,
  ink = renk.ink;
const speech: Voice = {
  speak(text, done, fail) {
    Speech.speak(text, {
      language: "tr-TR",
      rate: 0.9,
      onDone: done,
      onError: fail,
    });
  },
  stop: () => void Speech.stop().catch(() => {}),
};
const api =
  process.env.EXPO_PUBLIC_API_URL ??
  (__DEV__
    ? Platform.OS === "android"
      ? "http://10.0.2.2:8100"
      : "http://127.0.0.1:8100"
    : undefined);
type Layout = { large: boolean; spaced?: boolean };
function elements({ large, spaced }: Layout) {
  const f = (n: number) => ({
    fontSize: n * (large ? 1.2 : 1),
    lineHeight: Math.ceil(n * (large ? 1.2 : 1) * (spaced ? 1.85 : 1.4)),
    color: ink,
  });
  const text = (t: string) => (
    <Text selectable style={f(15)}>
      {t}
    </Text>
  );
  const heading = (t: string) => (
    <Text accessibilityRole="header" style={[f(17), c.bold]}>
      {t}
    </Text>
  );
  const button = (
    id: string,
    label: string,
    run: () => void,
    selected?: boolean,
    disabled = false,
  ) => (
    <Pressable
      key={id}
      testID={id}
      accessibilityRole="button"
      disabled={disabled}
      accessibilityState={{ selected, disabled }}
      onPress={() => {
        Keyboard.dismiss();
        run();
      }}
      style={[
        c.button,
        selected && { backgroundColor: pine },
        disabled && { opacity: 0.65 },
      ]}
    >
      <Text
        style={[
          f(14),
          c.bold,
          { color: selected ? "white" : pine, textAlign: "center" },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
  const input = (
    id: string,
    label: string,
    value: string,
    change: (v: string) => void,
    maxLength: number,
    multiline = false,
  ) => (
    <View style={{ gap: 6 }}>
      <Text style={[f(14), c.bold]}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        testID={id}
        maxLength={maxLength}
        style={[
          f(15),
          c.input,
          multiline && {
            minHeight: 96,
            maxHeight: 220,
            textAlignVertical: "top",
          },
        ]}
        value={value}
        onChangeText={change}
        multiline={multiline}
      />
    </View>
  );
  return { f, text, heading, button, input };
}
export function SourceEditor(props: Layout & { m: Source; top: () => void }) {
  const { m, top } = props,
    { f, text, heading, button, input } = elements(props);
  async function pick() {
    try {
      const file = await getDocumentAsync({
        copyToCacheDirectory: true,
        multiple: false,
      });
      if (file.canceled) return;
      const a = file.assets[0],
        local = new File(a.uri);
      await m.load(
        {
          name: a.name,
          size: a.size ?? local.size,
          text: () => local.text(),
          arrayBuffer: () => local.arrayBuffer(),
        },
        api,
      );
    } catch {
      m.setError("Dosya açılamadı. Cihazındaki bir dosyayı seç.");
    }
  }
  if (m.draft)
    return (
      <>
        {heading("Materyal önizlemesi")}
        {text(
          m.draft.title +
            " · Kaynağa dönersen önizlemedeki düzenlemeler silinir.",
        )}
        {button("material-back", "Kaynağa dön", () => {
          m.back();
          top();
        })}
        <MaterialReader
          topics={m.draft.topics}
          material={m.draft.material}
          prefs={null}
          scores={{}}
          large={props.large}
          spaced={props.spaced}
          preview={m}
        />
        <Pressable
          testID="material-approve"
          accessibilityRole="checkbox"
          accessibilityState={{ checked: m.approved }}
          style={c.panel}
          onPress={() => m.approve(!m.approved)}
        >
          <Text style={[f(15), c.bold, { color: pine }]}>
            {m.approved ? "☑" : "☐"} Tüm bölümleri ve düzeyleri onaylıyorum
          </Text>
        </Pressable>
      </>
    );
  return (
    <>
      {heading("Kaynaktan ders hazırla")}
      <View style={c.panel}>
        {button(
          "material-file",
          m.busy ? "Okunuyor…" : "Dosya seç",
          pick,
          true,
          m.busy,
        )}
        {text(formats)}
        <Text style={f(13)}>
          PDF, sunum ve Word dosyaları metin çıkarma servisine gider. TXT ve MD
          cihazda açılır.
        </Text>
      </View>
      {m.sections.length ? (
        <>
          {text(m.message)}
          {button("material-remove", "Dosyayı kaldır", m.resetFile)}
          {text(
            m.selected.length +
              " / " +
              m.sections.length +
              " bölüm seçildi · En fazla 20",
          )}
          {m.sections.map((s, i) =>
            button(
              "material-section-" + i,
              s.ref + " · " + s.text.slice(0, 90),
              () => m.toggle(i),
              m.selected.includes(i),
            ),
          )}
        </>
      ) : (
        input("material-note", "Ders notu", m.note, m.setNote, 90000, true)
      )}
      {input("material-title", "Ders adı", m.title, m.setTitle, 100)}
      {input("material-goal", "Ortak öğrenme hedefi", m.goal, m.setGoal, 180)}
      {!!m.error && (
        <Text accessibilityRole="alert" style={[f(15), { color: "#963311" }]}>
          {m.error}
        </Text>
      )}
      {button(
        "material-prepare",
        "Materyale dönüştür",
        () => {
          if (m.prepare()) top();
        },
        true,
        m.busy,
      )}
    </>
  );
}
export function MaterialReader(props: ReaderProps & Layout) {
  const m = useReader(props, speech),
    { level, topic, data, answer, q } = m;
  const { material, topics, preview } = props;
  const { f, text, heading, button, input } = elements(props);
  const [expanded, expand] = useState(false),
    [short, showShort] = useState(false);
  function move(i: number) {
    expand(false);
    showShort(false);
    m.move(i);
  }
  return (
    <>
      <View style={[c.panel, { backgroundColor: "#075645" }]}>
        <Text style={[f(13), { color: "#bcebd6" }]}>ORTAK HEDEF</Text>
        <Text style={[f(17), c.bold, { color: "white" }]}>{material.goal}</Text>
        <Text style={[f(14), { color: "white" }]}>
          {material.refs[m.page]} · {m.page + 1} / {topics.length}
        </Text>
        {topics.length > 1 && (
          <View style={c.row}>
            {button(
              "material-prev",
              "Önceki",
              () => move(m.page - 1),
              false,
              !m.page,
            )}
            {button(
              "material-next",
              "Sonraki",
              () => move(m.page + 1),
              false,
              m.page === topics.length - 1,
            )}
          </View>
        )}
      </View>
      <View style={c.row}>
        {variants.map((v, i) =>
          button("variant-" + i, v, () => m.select(i), level === i),
        )}
      </View>
      {preview ? (
        <View style={c.panel}>
          {input(
            "preview-title",
            "Bölüm başlığı",
            topic.title,
            (v) => preview.edit("title", v),
            100,
          )}
          {input(
            "preview-body",
            "Kaynak metni",
            topic.body,
            (v) => preview.edit("body", v),
            5000,
            true,
          )}
          {input(
            "preview-guidance",
            variants[level] + " yönergesi",
            material.notes[level],
            (v) => preview.edit("note", v),
            400,
            true,
          )}
        </View>
      ) : (
        text("Önerilen düzey · " + variants[m.auto])
      )}
      {heading(topic.title)}
      {button(
        "material-listen",
        m.speaking ? "Durdur" : "Sesli dinle",
        m.listen,
      )}
      {!!m.error && text(m.error)}
      <View style={c.panel}>
        <Text style={[f(14), c.bold, { color: pine }]}>
          Kaynak özeti · {data.minutes} dk
        </Text>
        {text(data.summary)}
        {data.bar ? (
          <>
            <View
              accessible
              accessibilityLabel={
                data.bar.d + " eş parçanın " + data.bar.n + " tanesi boyalı"
              }
              style={{ flexDirection: "row", gap: 2, height: 44 }}
            >
              {Array.from({ length: data.bar.d }, (_, i) => (
                <View
                  key={i}
                  style={{
                    flex: 1,
                    borderWidth: 1,
                    borderRadius: 4,
                    borderColor: pine,
                    backgroundColor: i < data.bar!.n ? pine : "white",
                  }}
                />
              ))}
            </View>
            <Text style={[f(18), c.bold, { color: pine, textAlign: "center" }]}>
              {data.bar.n}/{data.bar.d}
            </Text>
          </>
        ) : (
          <View style={{ gap: 8 }}>
            {!!data.keys.length && (
              <Text style={f(13)}>
                Bir kavram seç ve kaynaktaki cümleyi gör.
              </Text>
            )}
            <View style={c.row}>
              {data.keys.map((k, i) =>
                button(
                  "keyword-" + i,
                  k,
                  () => m.highlight(i === m.keyword ? null : i),
                  i === m.keyword,
                ),
              )}
            </View>
            {m.keyword !== null && (
              <Text style={[f(15), c.yellow]}>{data.links[m.keyword]}</Text>
            )}
          </View>
        )}
        {heading("Çalışma yönergesi")}
        {text(data.guidance)}
        {!!data.activity && (
          <Text style={[f(15), c.yellow]}>Etkinlik · {data.activity}</Text>
        )}
      </View>
      {q ? (
        <View style={c.panel}>
          {heading("Kaynak testi · " + (m.step + 1) + " / " + data.quiz.length)}
          {text("Metindeki boşluğu hangi sözcük tamamlar?")}
          <Text style={[f(16), c.bold]}>{q[0]}</Text>
          <View style={c.row}>
            {q[1].map((o, i) =>
              button(
                "material-answer-" + i,
                o,
                () => m.respond(i),
                answer === i,
                answer !== undefined,
              ),
            )}
          </View>
          {answer !== undefined && (
            <>
              <Text accessibilityLiveRegion="polite" style={[f(16), c.bold]}>
                {answer === q[2] ? "Doğru!" : "Doğru cevap " + q[1][q[2]] + "."}
              </Text>
              {text(material.refs[m.page] + " · " + q[3])}
              {m.end && heading(m.score + " / " + data.quiz.length + " doğru")}
              {button(
                "material-continue",
                m.end ? "Tekrar çöz" : "Sonraki soru",
                m.next,
                true,
              )}
            </>
          )}
        </View>
      ) : (
        text("Soru hazırlamak için bu bölümde daha fazla metin gerekiyor.")
      )}
      {button(
        "material-source",
        "Kaynak metnin tamamı",
        () => expand(!expanded),
        expanded,
      )}
      {expanded && text(topic.body)}
      {button(
        "material-short",
        "Kısa not · SMS için",
        () => showShort(!short),
        short,
      )}
      {short && text(data.sms)}
    </>
  );
}
const c = StyleSheet.create({
  bold: { fontWeight: "800", letterSpacing: -0.3 },
  row: { flexDirection: "row", alignItems: "center", gap: 7, flexWrap: "wrap" },
  panel: { gap: 10, padding: 14, borderRadius: 16, backgroundColor: "#f2f8f3" },
  button: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: "#e1f1e6",
    minHeight: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexGrow: 1,
  },
  input: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#bacbc3",
    padding: 12,
    backgroundColor: "white",
  },
  yellow: {
    padding: 10,
    backgroundColor: "#ffefc9",
    borderRadius: 10,
    overflow: "hidden",
  },
});
