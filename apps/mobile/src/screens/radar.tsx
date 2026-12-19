import { Text } from "./type";
import { BannerFill } from "./surface";
import { useEffect } from "react";
import {
  View,
  Pressable,
  TextInput,
  AppState,
  Platform,
  StyleSheet,
} from "react-native";
import Storage from "expo-sqlite/kv-store";
import { randomUUID } from "expo-crypto";
import {
  Check,
  ChartNoAxesColumn,
  Users,
  Radio,
  BookOpen,
} from "lucide-react-native";
import { topics } from "@esitai/shared/src/assistant";
import { lessons } from "@esitai/shared";
import {
  tabs,
  filters,
  fields,
  shareLabels,
  type Meter,
  rate,
  percent,
  details,
  recommendations,
  stamp,
} from "@esitai/shared/src/radar";
import {
  useRadar,
  useWorkspace,
  useConsent,
  type ConsentProps,
  type PanelProps,
  type WorkspaceProps,
} from "@esitai/shared/src/use-radar";
import { client } from "./account";
import { renk } from "./theme";
const pine = renk.pineKoyu,
  ink = renk.ink;
const api =
  process.env.EXPO_PUBLIC_API_URL ??
  (__DEV__
    ? Platform.OS === "android"
      ? "http://10.0.2.2:8100"
      : "http://127.0.0.1:8100"
    : undefined);
function controls(large: boolean) {
  const font = (size: number) => ({
    fontSize: size * (large ? 1.2 : 1),
    lineHeight: Math.ceil(size * (large ? 1.2 : 1) * 1.42),
    color: ink,
  });
  function b(
    id: string,
    label: string,
    onPress: () => void,
    active = false,
    disabled = false,
  ) {
    return (
      <Pressable
        key={id}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled, selected: active }}
        testID={"radar-" + id}
        onPress={onPress}
        disabled={disabled}
        style={[
          s.button,
          active && { backgroundColor: pine },
          disabled && { opacity: 0.55 },
        ]}
      >
        {active && <Check color="white" size={16} />}
        <Text
          style={[
            font(14),
            s.bold,
            { flexShrink: 1, color: active ? "white" : pine },
          ]}
        >
          {label}
        </Text>
      </Pressable>
    );
  }
  function p(value: string) {
    return <Text style={[font(14), { color: "#465f56" }]}>{value}</Text>;
  }
  function h(value: string) {
    return (
      <Text accessibilityRole="header" style={[font(18), s.bold]}>
        {value}
      </Text>
    );
  }
  function bar(row: Meter, color = pine) {
    const value = rate(row.count, row.total);
    return (
      <View
        key={row.label}
        style={{ gap: 6 }}
        accessible
        accessibilityLabel={
          row.label +
          ", " +
          value +
          ", " +
          row.count +
          " / " +
          row.total +
          " " +
          (row.note ?? "")
        }
      >
        <View style={s.row}>
          <Text style={[font(15), s.bold, { flex: 1 }]}>{row.label}</Text>
          <Text style={[font(14), s.bold]}>{value}</Text>
        </View>
        <View style={s.track}>
          <View
            style={{
              backgroundColor: color,
              height: 10,
              borderRadius: 6,
              width: ((percent(row.count, row.total) ?? 0) +
                "%") as `${number}%`,
            }}
          />
        </View>
        {p(row.count + " / " + row.total + (row.note ? " · " + row.note : ""))}
      </View>
    );
  }
  return { b, p, h, bar, font };
}
export function RadarConsent(props: ConsentProps & { large: boolean }) {
  const { b, p, h } = controls(props.large),
    m = useConsent(client, props);
  return (
    <View style={s.box}>
      {h("Radar paylaşımı")}
      {p(
        "Yalnızca " +
          props.name +
          " öğretmenine, adınla birlikte seçtiğin güncel özeti gönder. Sohbet ve tek tek yanıtlar paylaşılmaz. Yeni sonuçlar için tekrar paylaşman gerekir. Test puanlarını art arda paylaşırsan öğretmenin son iki paylaşımı görebilir.",
      )}
      {!!m.status && p(m.status)}
      {fields.map((f) =>
        b(
          "share-" + f,
          shareLabels[f],
          () => m.toggle(f),
          m.selected.includes(f),
          m.busy || !m.ready,
        ),
      )}
      {m.selected.includes("methods") &&
        p(m.checks + " tamamlanmış yöntem kontrolü")}
      {b(
        "share",
        m.saved ? "Radar özetini güncelle" : "Radar özetini paylaş",
        m.save,
        false,
        !m.ready || m.busy || !m.selected.length,
      )}
      {m.saved &&
        b("remove", "Radar paylaşımını kaldır", m.remove, false, m.busy)}
      {b("status", "Radar durumunu yenile", m.refresh, false, m.busy)}
      {!!m.message && p(m.message)}
    </View>
  );
}
export function TeacherPanel(props: PanelProps & { large: boolean }) {
  const panel = useRadar(client, Storage, props.owner);
  const { room, rooms, updated, busy, online, error } = panel;
  const { b, p, h, font } = controls(props.large);
  useEffect(() => {
    const sub = AppState.addEventListener("change", (s) =>
      s === "active" ? void panel.refresh() : panel.hide(),
    );
    return () => sub.remove();
  }, [panel.refresh, panel.hide]);
  return (
    <>
      <View style={[s.box, { overflow: "hidden" }]}>
        <BannerFill />
        <Text
          accessibilityRole="header"
          style={[font(23), s.bold, { color: "white" }]}
        >
          Öğretmen paneli
        </Text>
        <Text style={[font(14), { color: "#dbf5e7" }]}>
          {updated
            ? (online ? "Son eşitleme · " : "Kayıtlı özet · ") + updated
            : busy
              ? "Sınıflar yükleniyor…"
              : "Güncel özet için bağlantı gerekli."}
        </Text>
        <View style={s.row}>
          {b("refresh", "Yenile", panel.refresh, false, busy)}
          {b("manage", "Sınıf yönetimi", props.classes)}
          {b("courses", "Ders ve atama", props.courses)}
        </View>
      </View>
      {!!error && p(error)}
      {!room && !busy && online && (
        <View style={s.box}>
          {h("İlk sınıfını oluştur")}
          {p(
            "Sınıf koduyla öğrenci ekleyebilir veya cihazı olmayan öğrenci için kâğıt kaydı açabilirsin.",
          )}
          {b("create", "Sınıf oluştur", props.classes)}
        </View>
      )}
      {!!room && (
        <>
          <View style={s.row}>
            {rooms.map((v, i) =>
              b(
                "class-" + i,
                v.name,
                () => panel.choose(v.id),
                room.id === v.id,
              ),
            )}
          </View>
          <RoomPanel
            owner={props.owner}
            room={room}
            panel={panel}
            large={props.large}
            key={room.id}
          />
        </>
      )}
    </>
  );
}
function RoomPanel(props: WorkspaceProps & { large: boolean }) {
  const { room: d, panel } = props;
  const { tab, move, online } = panel;
  const m = useWorkspace(client, Storage, props, randomUUID, api);
  const { b, p, h, font, bar } = controls(props.large);
  const actions = recommendations(d);
  return (
    <>
      <View style={s.row}>
        {(
          [
            [Users, d.size, "Öğrenci", "Kâğıt kaydı · " + d.paper],
            [BookOpen, d.courses, "Atanan ders", "Ödevler dahil"],
            [
              ChartNoAxesColumn,
              d.shared,
              "Radar özeti",
              "Hesaplı öğrenci · " + (d.size - d.paper),
            ],
            [
              Radio,
              d.access ? d.risks : "—",
              "Erişim kısıtı",
              d.access + " erişim bildirimi",
            ],
          ] as const
        ).map(([Icon, n, label, hint]) => (
          <View key={label} style={s.stat}>
            <View style={s.row}>
              <Icon color={pine} size={20} />
              <Text style={[font(22), s.bold]}>{n}</Text>
            </View>
            <Text style={[font(14), s.bold]}>{label}</Text>
            {p(hint)}
          </View>
        ))}
      </View>
      <View style={s.row}>
        {tabs.map((v, i) => b("tab-" + i, v, () => move(i), tab === i))}
      </View>
      {tab === 0 && (
        <>
          <View style={s.box}>
            {h("Sınıf başarısı")}
            {p("Paylaşılan en iyi test sonuçları · Doğru / toplam soru")}
            {d.scores.map((row) => bar(row))}
            {bar(d.paperScore, "#7951ad")}
          </View>
          <View style={s.box}>
            {h("Ortak öğrenme eksikleri")}
            {p(
              "Tekrar önerilen / değerlendirilen öğrenci. Önce paylaşılan harita, yoksa doğrulanmış kitapçık kullanılır.",
            )}
            {d.gaps.some((g) => g.total)
              ? d.gaps.filter((g) => g.total).map((row) => bar(row, "#b96120"))
              : p("Henüz harita veya kitapçık verisi yok.")}
            {b("support", "Tekrar önerilerini incele", () => {
              m.change(1);
              m.search("");
              move(2);
            })}
          </View>
          <View style={s.box}>
            {h("Öğretim yöntemleri")}
            {p(
              d.contributors +
                " öğrenci · Aynı kontrolde anlatımdan önce ve sonra iki soru. Sonuçlar yöntemlerin etkisini tek başına göstermez.",
            )}
            {d.pairs.map((row) => bar(row, "#7951ad"))}
          </View>
          <View style={[s.box, { backgroundColor: "#fff7e1" }]}>
            {h("Sınıf için öneriler")}
            {actions.map((text) => (
              <Text key={text} style={font(15)}>
                {text}
              </Text>
            ))}
            {b("work", "Çalışma hazırla", () => move(3))}
          </View>
        </>
      )}
      {tab === 1 && (
        <>
          <View style={s.box}>
            {h("Teknolojik erişim")}
            {b(
              "positive",
              "Yalnızca bildirilen ihtiyaçlar",
              () => m.onlyPositive(!m.positive),
              m.positive,
            )}
            {p(
              d.access +
                " öğrenci paylaştı. Aynı kişi birden fazla grupta yer alabilir.",
            )}
            {!m.needs.length && p("Bu filtrede erişim bildirimi yok.")}
            {m.needs.map((row) => bar(row, "#b96120"))}
            {b("needs", "Erişim desteğini incele", () => {
              m.change(2);
              m.search("");
              move(2);
            })}
          </View>
          <View style={s.box}>
            {h("Okuma tercihleri")}
            {p(
              d.reading +
                " öğrenci paylaştı. Tercihler materyal hazırlamaya yardımcı olur.",
            )}
            {!m.readingNeeds.length && p("Bu filtrede okuma tercihi yok.")}
            {m.readingNeeds.map((row) => bar(row, "#7951ad"))}
            {p("Kâğıt kayıtları ve paylaşılmayan bilgiler oranlara katılmaz.")}
          </View>
          <View style={s.box}>
            {h("Erişim ve test sonuçları")}
            {p(
              "Kısıtlı grupta interneti sınırlı olan, cihazı ortak kullanan veya kişisel akıllı cihazı olmayanlar yer alır. Aynı testi paylaşan en az üçer öğrenci gerekir. Fark, neden göstermez.",
            )}
            {d.comparisons.map((x) => (
              <View key={x.label}>
                <Text style={[font(15), s.bold]}>{x.label}</Text>
                {p(x.info)}
                {p(x.text)}
              </View>
            ))}
            {p(actions[0])}
          </View>
        </>
      )}
      {tab === 2 && (
        <View style={s.box}>
          {h("Öğrenci gelişimi")}
          {!online ? (
            p("Öğrenci raporları yalnızca bağlantı varken açılır.")
          ) : (
            <>
              <TextInput
                testID="radar-search"
                accessibilityLabel="Öğrenci ara"
                placeholder="Öğrenci ara"
                style={[s.input, font(15)]}
                value={m.query}
                onChangeText={m.search}
              />
              <View style={s.row}>
                {filters.map((v, i) =>
                  b("filter-" + i, v, () => m.change(i), m.filter === i),
                )}
              </View>
              {!m.people.length && p("Eşleşen öğrenci yok.")}
              {m.people.map((student, i) => {
                const open = m.expanded === student.id,
                  doc = details(student);
                return (
                  <View key={student.id} style={{ gap: 9 }}>
                    {b(
                      "student-" + i,
                      student.name +
                        " · " +
                        (student.paper ? "Kâğıt" : "Sınıf") +
                        " · " +
                        student.id.slice(0, 4),
                      () => m.expand(open ? "" : student.id),
                      open,
                    )}
                    {open && (
                      <>
                        {student.at && p("Radar özeti · " + stamp(student.at))}
                        {doc.rows.map((v, j) => (
                          <Text style={font(14)} key={j}>
                            {v}
                          </Text>
                        ))}
                        {doc.recommendations.map((v) => (
                          <Text style={[font(15), s.note]} key={v}>
                            {v}
                          </Text>
                        ))}
                      </>
                    )}
                  </View>
                );
              })}
            </>
          )}
        </View>
      )}
      {tab === 3 && (
        <>
          <View style={s.box}>
            {h("Çalışma önerisi")}
            {p(actions[0])}
            <View style={s.row}>
              {topics.map((k, i) =>
                b(
                  "topic-" + k,
                  lessons[i].title,
                  () => m.select(k),
                  m.topic === k,
                  m.busy,
                ),
              )}
            </View>
            {b("example", "Örnek hazırla", m.suggest, false, m.busy)}
            {m.example && (
              <>
                {h(
                  (m.example.source === "model"
                    ? "Model önerisi"
                    : "Hazır içerik") +
                    " · " +
                    m.example.title,
                )}
                {p(m.example.body)}
                {b(
                  "copy",
                  m.draft.body || m.draft.title
                    ? "Taslağı örnekle değiştir"
                    : "Ödeve aktar",
                  m.copy,
                  false,
                  m.busy || !m.ready,
                )}
              </>
            )}
            {p("Özel ders notum")}
            <TextInput
              testID="radar-note"
              accessibilityLabel="Özel ders notum"
              placeholder="Yalnızca bu cihazda kalır"
              maxLength={1500}
              editable={m.ready && !m.busy}
              multiline
              style={[s.input, font(15)]}
              value={m.draft.note}
              onChangeText={(note) => m.edit({ note })}
            />
          </View>
          <View style={s.box}>
            {h("Ödev taslağı · " + d.name)}
            {p("Ödev başlığı")}
            <TextInput
              testID="radar-title"
              accessibilityLabel="Ödev başlığı"
              editable={m.ready && !m.busy}
              maxLength={90}
              style={[s.input, font(15)]}
              value={m.draft.title}
              onChangeText={(title) => m.edit({ title })}
            />
            {p("Yönerge")}
            <TextInput
              testID="radar-body"
              accessibilityLabel="Yönerge"
              editable={m.ready && !m.busy}
              maxLength={2000}
              multiline
              style={[s.input, font(15), { minHeight: 120 }]}
              value={m.draft.body}
              onChangeText={(body) => m.edit({ body })}
            />
            {!!m.saved && p(m.saved)}
            {p(
              "Ödev, bu sınıftaki öğrenci hesaplarına ders olarak atanır. Kâğıt kayıtları için basılı çalışma hazırla.",
            )}
            {!online && p("Yayımlamak için bağlantı gerekli.")}
            {m.confirm ? (
              <>
                {b("cancel", "Vazgeç", () => m.ask(false))}
                {b(
                  "confirm",
                  d.name + " sınıfına ata",
                  m.publish,
                  true,
                  !m.valid,
                )}
              </>
            ) : (
              b("publish", "Ödevi yayımla", () => m.ask(true), false, !m.valid)
            )}
            {!!m.status && (
              <Text accessibilityLiveRegion="polite" style={font(15)}>
                {m.status}
              </Text>
            )}
          </View>
        </>
      )}
    </>
  );
}
const s = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" },
  box: {
    padding: 16,
    gap: 15,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#dae4dc",
    backgroundColor: "white",
  },
  button: {
    borderWidth: 1,
    borderColor: "#86a499",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 11,
    minHeight: 46,
    maxWidth: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  bold: { fontWeight: "800" },
  track: { height: 10, borderRadius: 6, backgroundColor: "#e7ede9" },
  stat: {
    width: "48%",
    alignSelf: "stretch",
    backgroundColor: "white",
    borderColor: "#dae4dc",
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    gap: 5,
  },
  input: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#86a499",
    backgroundColor: "white",
    minHeight: 48,
    padding: 12,
    textAlignVertical: "top",
  },
  note: { padding: 10, backgroundColor: "#fff1cb", borderRadius: 9 },
});
