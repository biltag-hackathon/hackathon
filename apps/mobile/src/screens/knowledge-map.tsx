import { smsSummary } from "@esitai/shared/src/access";
import { Text } from "./type";
import { useRef } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import {
  MapPinned,
  Check,
  CircleDashed,
  Compass,
  Flag,
} from "lucide-react-native";
import Storage from "expo-sqlite/kv-store";
import {
  curriculum,
  skills,
  labels,
  type Status,
} from "@esitai/shared/src/knowledge";
import {
  useMap,
  useMapReview,
  type MapProps,
  type Sharing,
} from "@esitai/shared/src/use-map";
import { RadarConsent } from "./radar";
import { client } from "./account";
import { renk } from "./theme";

const pine = renk.pine,
  ink = renk.ink;
const states = {
  shown: [Check, pine, "#d6f3e5"],
  unknown: [CircleDashed, "#566963", "#eff1f0"],
  support: [Flag, "#884a0a", "#ffebbd"],
  checking: [Compass, "#573897", "#efe6ff"],
} as const;
const font = (size: number, large: boolean, spaced = false) => ({
  fontSize: size * (large ? 1.2 : 1),
  lineHeight: Math.ceil(size * (large ? 1.2 : 1) * (spaced ? 1.95 : 1.4)),
});
function button(
  label: string,
  id: string,
  run: () => void,
  large: boolean,
  main = false,
  disabled = false,
  selected?: boolean,
) {
  return (
    <Pressable
      key={id}
      testID={id}
      accessibilityRole="button"
      accessibilityState={{ disabled, selected }}
      disabled={disabled}
      onPress={run}
      style={[
        c.button,
        main && { backgroundColor: "#ffcb5a" },
        selected && { backgroundColor: pine },
      ]}
    >
      <Text
        style={[
          font(14, large),
          c.bold,
          { color: selected ? "white" : main ? ink : pine },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}
export function KnowledgeMap(
  props: MapProps & {
    large: boolean;
    spaced?: boolean;
    scroll: (y: number) => void;
  },
) {
  const m = useMap(props, Storage);
  const { large, spaced } = props;
  const top = useRef(0),
    detail = useRef(0);
  const jump = (action: () => void) => {
    action();
    requestAnimationFrame(() => props.scroll(top.current + detail.current - 8));
  };
  const f = (n: number) => font(n, large);
  const p = (text: string) => (
    <Text style={[font(15, large, spaced), { color: ink }]}>{text}</Text>
  );
  if (!m.ready) return p("Bilgi haritan hazırlanıyor…");
  const q = m.question;
  return (
    <View
      style={{ gap: 14 }}
      onLayout={(e) => {
        top.current = e.nativeEvent.layout.y;
      }}
    >
      <View style={c.row}>
        <MapPinned color={pine} size={24} />
        <Text accessibilityRole="header" style={[f(21), c.bold]}>
          Bilgi haritam
        </Text>
        <Text style={[f(14), { color: pine }]}>
          {m.shown} / 6 beceri gösterildi
        </Text>
      </View>
      {m.error &&
        p("Asistan geçmişi okunamadı. Diğer cevaplarınla devam edebilirsin.")}
      <View style={c.row}>
        {skills.map((id) => {
          const state = m.status[id],
            [Icon, color, bg] = states[state],
            selected = m.skill === id;
          return (
            <Pressable
              key={id}
              testID={"map-" + id}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => jump(() => m.choose(id))}
              style={[
                c.node,
                selected && { borderColor: pine, backgroundColor: "#f3fff7" },
              ]}
            >
              <View style={[c.symbol, { backgroundColor: bg }]}>
                <Icon size={18} color={color} />
              </View>
              <Text style={[f(14), c.bold, { textAlign: "center" }]}>
                {curriculum[id].name}
              </Text>
              <Text style={[f(13), { color: "#52665e" }]}>{labels[state]}</Text>
            </Pressable>
          );
        })}
      </View>
      <View
        style={c.panel}
        onLayout={(e) => {
          detail.current = e.nativeEvent.layout.y;
        }}
      >
        <Text style={[f(13), { color: pine }]}>
          {m.next === m.skill ? "Sıradaki adım" : "Seçtiğin beceri"} ·{" "}
          {labels[m.status[m.skill]]}
        </Text>
        <Text accessibilityRole="header" style={[f(20), c.bold]}>
          {m.item.name}
        </Text>
        {!q ? (
          <>
            {p(m.summary)}
            {!!m.hint && <View style={c.hint}>{p(m.hint)}</View>}
            <Text style={f(13)}>
              {m.item.needs.length ? "Önce gerekenler · " : ""}
              {m.needs}
            </Text>
            {p(m.item.tip)}
          </>
        ) : (
          <>
            <Text style={[f(16), c.bold]}>{q[0]}</Text>
            <View style={c.row}>
              {q[1].map((o, i) =>
                button(
                  o,
                  "probe-" + i,
                  () => m.respond(i),
                  large,
                  false,
                  m.answer !== undefined,
                  m.answer === i,
                ),
              )}
            </View>
            {m.answer !== undefined && (
              <View style={c.hint} accessibilityLiveRegion="polite">
                <Text testID="probe-result" style={[f(16), c.bold]}>
                  {m.answer === q[2]
                    ? "Doğru!"
                    : "Doğru cevap " + q[1][q[2]] + "."}
                </Text>
                {p(q[3])}
                {!!m.hint && p(m.hint)}
              </View>
            )}
          </>
        )}
        <View style={c.row}>
          {(!q || m.answer !== undefined) &&
            button(
              q ? "Yeni soru" : "Kısa soru çöz",
              "probe-start",
              () => jump(m.start),
              large,
              true,
            )}
          {m.canFollow &&
            button("Rotama dön", "probe-next", () => jump(m.follow), large)}
          {!q &&
            button(
              "Dersi aç",
              "probe-lesson",
              () => props.study(m.item.lesson),
              large,
            )}
        </View>
      </View>
      <View style={[c.panel, { backgroundColor: "#e6f4eb" }]}>
        <View style={c.row}>
          <Compass size={21} color={pine} />
          <Text accessibilityRole="header" style={[f(19), c.bold]}>
            Kişisel rotam
          </Text>
        </View>
        {p(m.reason)}
        {!!m.today.length && (
          <Text style={[f(15), c.bold]}>Bugün · {props.minutes} dk</Text>
        )}
        {m.today.map((id, i) => (
          <Pressable
            key={id}
            testID={"route-" + id}
            accessibilityRole="button"
            accessibilityState={{ selected: id === m.skill }}
            style={[c.row, { minHeight: 44, flexWrap: "nowrap" }]}
            onPress={() => jump(() => m.choose(id))}
          >
            <View
              style={[
                c.symbol,
                { backgroundColor: m.skill === id ? pine : "white" },
              ]}
            >
              <Text
                style={[
                  f(14),
                  c.bold,
                  { color: m.skill === id ? "white" : pine },
                ]}
              >
                {i + 1}
              </Text>
            </View>
            <Text style={[f(15), c.bold, { flex: 1 }]}>
              {curriculum[id].name}
            </Text>
            <Text style={f(18)}>→</Text>
          </Pressable>
        ))}
        {m.route.length > m.today.length &&
          p(
            "Sonraki günlere " +
              (m.route.length - m.today.length) +
              " adım kaldı.",
          )}
      </View>
      <Text style={[f(13), { color: "#52665e" }]}>
        Bu cihazdaki son iki doğru yanıt beceriyi gösterir. Son yanlış, tekrar
        önerisi verir. Harita soruları ders puanını değiştirmez.
      </Text>
      {props.room && (
        <MapReview
          key={props.room}
          room={props.room}
          owner={props.owner}
          learner={props.owner}
          status={m.status}
          large={large}
        />
      )}
      {!props.room &&
        p(
          "Radar paylaşımı isteğe bağlıdır. Kullanmak için Profilim bölümünden çalışma planını bir sınıfla paylaş. Hangi bilgileri göndereceğini burada ayrıca seçebilirsin.",
        )}
      {props.room && props.radar && (
        <RadarConsent
          key={"radar" + props.room}
          owner={props.owner}
          room={props.room}
          trials={m.trials}
          sms={smsSummary(props.access ?? [])}
          {...props.radar}
          large={large}
        />
      )}
    </View>
  );
}
export function MapReview(props: Sharing & { large: boolean }) {
  const r = useMapReview(client, props),
    student = !!props.status,
    { large } = props;
  const f = (n: number) => font(n, large);
  return (
    <View style={c.panel}>
      <Text style={[f(17), c.bold]}>
        {student ? "Öğretmen desteği" : "Bilgi haritasını değerlendir"}
      </Text>
      <Text style={f(15)}>
        {r.error
          ? "Harita paylaşımına erişilemedi. Bağlantıyı ve paylaşım iznini kontrol et."
          : r.busy
            ? "Güncelleniyor…"
            : student
              ? r.snapshot
                ? "Özet paylaşıldı. Yeniden paylaşırsan eski değerlendirme silinir."
                : "Planını paylaştığın öğretmene yalnızca altı becerinin şu anki durumunu gönderebilirsin."
              : !r.snapshot
                ? "Öğrenci henüz bir harita paylaşmadı."
                : "Paylaşılan özeti inceleyip kendi değerlendirmeni kaydet. Öğrencinin otomatik rotası değişmez."}
      </Text>
      {r.snapshot && r.draft && (
        <>
          {student && (
            <Text style={[f(15), c.bold]}>
              {r.snapshot.reviewed
                ? "Öğretmen değerlendirmesi"
                : "Paylaşılan özet"}
            </Text>
          )}
          {skills.map((id) => (
            <View key={id} style={{ gap: 6 }}>
              <Text style={[f(14), c.bold]}>
                {curriculum[id].name} ·{" "}
                {labels[student ? r.draft![id] : r.snapshot!.snapshot[id]]}
              </Text>
              {!student && (
                <View style={c.row}>
                  {Object.entries(labels).map(([mark, label]) =>
                    button(
                      label,
                      "review-" + id + "-" + mark,
                      () => r.edit({ ...r.draft!, [id]: mark as Status }),
                      large,
                      false,
                      r.busy,
                      mark === r.draft![id],
                    ),
                  )}
                </View>
              )}
            </View>
          ))}
        </>
      )}
      <View style={c.row}>
        {student &&
          !r.error &&
          button(
            r.snapshot ? "Özeti güncelle" : "Özeti paylaş",
            "share-map",
            r.share,
            large,
            true,
            r.busy,
          )}
        {student &&
          r.snapshot &&
          button(
            "Paylaşımı kaldır",
            "unshare-map",
            r.remove,
            large,
            false,
            r.busy,
          )}
        {!student &&
          r.snapshot &&
          button(
            "Değerlendirmeyi kaydet",
            "save-review",
            r.save,
            large,
            true,
            r.busy,
          )}
        {button(
          "Haritayı yenile",
          "refresh-map",
          r.refresh,
          large,
          false,
          r.busy,
        )}
      </View>
      {r.saved && <Text style={f(14)}>Değerlendirme kaydedildi.</Text>}
    </View>
  );
}
const c = StyleSheet.create({
  bold: { fontWeight: "800", letterSpacing: -0.3, color: ink },
  row: { flexDirection: "row", flexWrap: "wrap", gap: 8, alignItems: "center" },
  node: {
    width: "48%",
    alignSelf: "stretch",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 5,
    backgroundColor: "white",
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: "#e1e5de",
    gap: 4,
  },
  symbol: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  panel: {
    padding: 16,
    gap: 12,
    backgroundColor: "white",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#e1e5de",
  },
  hint: { backgroundColor: "#fff3d6", padding: 12, borderRadius: 12, gap: 6 },
  button: {
    backgroundColor: "#edf5f0",
    borderRadius: 12,
    minHeight: 44,
    minWidth: 54,
    paddingHorizontal: 14,
    paddingVertical: 9,
    alignItems: "center",
    justifyContent: "center",
  },
});
