import { Text } from "./type";
import { BannerFill } from "./surface";
import { Pressable, View, StyleSheet } from "react-native";
import { Check, RefreshCw } from "lucide-react-native";
import type { Profile } from "@esitai/shared/src/account";
import {
  fieldNames,
  planOwner,
  versionSummary,
  steps,
  allFields,
  chosen,
  describe,
  planFields,
  defaults,
  guidance,
  type Field,
  type Preferences,
} from "@esitai/shared/src/learning";
import {
  useSharedPlans,
  useSurvey,
  type Learner,
} from "@esitai/shared/src/use-learning";
import type { Scores } from "@esitai/shared";
import { type Book, outcome, summary } from "@esitai/shared/src/booklets";
import { MapReview } from "./knowledge-map";
import { client } from "./account";
import { renk } from "./theme";

const ink = renk.ink,
  pine = renk.pine;
const size = (n: number, large: boolean) => ({
  fontSize: n * (large ? 1.2 : 1),
});
function Choices({
  field,
  data,
  choose,
  teacher = false,
  large,
}: {
  field: Field;
  data: Preferences;
  choose: (field: Field, id: string) => void;
  teacher?: boolean;
  large: boolean;
}) {
  return (
    <View style={{ gap: 10 }}>
      <Text style={[s.bold, size(15, large)]}>
        {teacher
          ? (
              {
                grade: "Sınıf",
                minutes: "Günlük süre",
                goal: "Hedef",
              } as Record<string, string>
            )[field.id]
          : field.label}
      </Text>
      <View style={s.row}>
        {Object.entries(field.choices).map(([id, label]) => {
          const active = chosen(data, field, id);
          return (
            <Pressable
              key={id}
              testID={"pref-" + field.id + "-" + id}
              accessibilityRole={field.multi ? "checkbox" : "radio"}
              accessibilityState={{ checked: active }}
              onPress={() => choose(field, id)}
              style={[s.chip, active && s.on]}
            >
              {field.multi && active && <Check size={15} color={pine} />}
              <Text style={[s.option, size(14, large)]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
function Button({
  label,
  run,
  secondary = false,
  id,
  disabled = false,
}: {
  label: string;
  run: () => void;
  secondary?: boolean;
  id?: string;
  disabled?: boolean;
}) {
  return (
    <Pressable
      testID={id}
      accessibilityRole="button"
      disabled={disabled}
      onPress={run}
      style={[
        s.button,
        secondary && { backgroundColor: "#e1f2eb" },
        disabled && { opacity: 0.55 },
      ]}
    >
      <Text
        style={[s.bold, { color: secondary ? pine : "white", fontSize: 15 }]}
      >
        {label}
      </Text>
    </Pressable>
  );
}
export function LearnerProfile({
  books,
  model,
  reading,
  scores,
  large,
  study,
  top,
}: {
  books: Book[];
  model: Learner;
  reading: string[];
  scores: Scores;
  large: boolean;
  study: (id: number) => void;
  top: () => void;
}) {
  const v = useSurvey(model, scores, reading);
  const { data, step, level } = v;
  const move = (n: number) => {
    if (v.move(n)) top();
  };
  if (!model.loaded) return <Text>Profil yükleniyor…</Text>;
  return (
    <>
      <View style={[s.row, { flexWrap: "nowrap" }]}>
        <Text
          accessibilityRole="header"
          style={[s.bold, size(22, large), { flex: 1 }]}
        >
          Öğrenme profilim
        </Text>
        <Pressable
          testID="profileRefresh"
          accessibilityRole="button"
          accessibilityLabel="Profili yenile"
          onPress={model.sync}
          style={s.chip}
        >
          <RefreshCw color={pine} size={17} />
        </Pressable>
      </View>
      {!!model.status && (
        <Text accessibilityLiveRegion="polite" style={s.option}>
          {model.status}
        </Text>
      )}
      {books.length > 0 && (
        <View style={s.panel}>
          <Text style={s.bold}>Basılı çalışmalarım</Text>
          {books
            .slice(-3)
            .reverse()
            .map((b) => (
              <View key={b.id}>
                <Text style={s.bold}>{outcome(b)}</Text>
                <Text style={s.note}>{summary(b)}</Text>
              </View>
            ))}
        </View>
      )}
      {model.conflict && (
        <View style={s.panel}>
          <Text style={s.bold}>Profilin başka bir cihazda da değişti.</Text>
          {model.conflict.settings && (
            <Text>
              Bu cihaz · {versionSummary(model.record, model.record.rooms)}
              {"\n"}Sunucu ·{" "}
              {versionSummary(model.conflict, model.record.rooms)}
            </Text>
          )}
          <Button
            label="Bu cihazdakini koru"
            run={() => {
              v.cancel();
              model.resolve(false);
            }}
          />
          <Button
            label="Sunucudakini kullan"
            secondary
            run={() => {
              v.cancel();
              model.resolve(true);
            }}
          />
        </View>
      )}
      <View style={s.panel}>
        {v.editing ? (
          <>
            <View style={s.row}>
              {steps.map((part, i) => (
                <View
                  key={part.title}
                  style={{
                    flex: 1,
                    height: 6,
                    borderRadius: 6,
                    backgroundColor: i <= step ? "#128368" : "#e3ebe5",
                  }}
                />
              ))}
            </View>
            <Text style={s.tag}>ADIM {step + 1} / 3</Text>
            <Text accessibilityRole="header" style={[s.bold, size(20, large)]}>
              {steps[step].title}
            </Text>
            {steps[step].fields.map((field) => (
              <Choices
                key={field.id}
                field={field}
                data={data}
                choose={v.choose}
                large={large}
              />
            ))}
            {step === 2 && (
              <>
                <Text style={s.note}>
                  İstersen birden çok seçenek seçebilirsin. Sağlık bilgisi
                  gerekmez.
                </Text>
                <Text style={[s.bold, size(16, large)]}>
                  Çalışma planımı kim düzenleyebilir?
                </Text>
                {[
                  { id: null, teacher: "Yalnızca ben", name: "" },
                  ...model.record.rooms,
                ].map((r) => (
                  <Pressable
                    key={r.id ?? "me"}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: r.id === v.sharedClass }}
                    style={[s.chip, v.sharedClass === r.id && s.on]}
                    onPress={() => v.share(r.id)}
                  >
                    <Text style={s.option}>
                      {r.id ? r.teacher + " · " + r.name : r.teacher}
                    </Text>
                  </Pressable>
                ))}
                <Text style={s.note}>
                  Seçtiğin öğretmen yalnızca sınıf düzeyini, hedefini ve günlük
                  süreni görebilir ve değiştirebilir. Paylaşım değişiklikleri
                  eşitlemeden sonra geçerli olur.
                </Text>
              </>
            )}
            {!!v.error && (
              <Text accessibilityRole="alert" style={{ color: "#923315" }}>
                {v.error}
              </Text>
            )}
            <Button
              id="profileNext"
              disabled={!!model.conflict}
              label={step === 2 ? "Profili kaydet" : "Devam"}
              run={() => move(step + 1)}
            />
            {step > 0 && (
              <Button secondary label="Geri" run={() => move(step - 1)} />
            )}
            {model.record.settings && (
              <Button
                secondary
                label="Vazgeç"
                run={() => {
                  v.cancel();
                  top();
                }}
              />
            )}
          </>
        ) : (
          <>
            <View style={[s.row, { justifyContent: "space-between" }]}>
              <Text style={[s.bold, size(18, large)]}>Tercihlerim</Text>
              <Button
                id="profileEdit"
                secondary
                label="Düzenle"
                run={() => move(0)}
              />
            </View>
            <Text
              style={[
                s.note,
                size(15, large),
                { backgroundColor: "#fff1ce", borderRadius: 12, padding: 14 },
              ]}
            >
              {guidance(data)}
            </Text>
            {allFields.map((f, i) => (
              <View key={f.id} style={s.detail}>
                <Text style={s.note}>{fieldNames[i]}</Text>
                <Text style={[s.bold, size(15, large)]}>
                  {describe(data, f)}
                  {i === 0 ? ". sınıf" : ""}
                </Text>
              </View>
            ))}
            <Text style={s.note}>
              Planı düzenleyen · {planOwner(v.sharedClass, model.record.rooms)}
            </Text>
          </>
        )}
      </View>
      <View style={[s.panel, { overflow: "hidden" }]}>
        <BannerFill />
        <Text style={[s.tag, { color: "#b0ebce" }]}>KESİRLER · 5. SINIF</Text>
        <Text style={[s.bold, size(22, large), { color: "white" }]}>
          {level.title}
        </Text>
        <Text style={{ color: "white" }}>
          {level.count} / 3 test tamamlandı
        </Text>
        <View style={s.row}>
          {[1, 2, 3].map((i) => (
            <View
              key={i}
              style={{
                height: 7,
                flex: 1,
                borderRadius: 6,
                backgroundColor: i <= level.count ? "#ffcb5a" : "#4e8578",
              }}
            />
          ))}
        </View>
        {!!level.total && (
          <Text style={{ color: "white" }}>
            En iyi sonuçlarınla {level.total} soruda {level.correct} doğru.
          </Text>
        )}
        <Text style={{ color: "white" }}>{level.suggestion}</Text>
        <Button
          secondary
          label={level.total ? "Derse git" : "İlk derse git"}
          run={() => study(level.next)}
        />
        <Text style={{ color: "#d7f1e5" }}>
          Bu gösterge yalnızca tamamladığın kesirler testlerine göre
          güncellenir.
        </Text>
      </View>
    </>
  );
}
export function SharedPlans({
  profile,
  room,
  large,
}: {
  profile: Profile;
  room: string;
  large: boolean;
}) {
  const m = useSharedPlans(client, profile, room);
  if (!m.plans.length && !m.message) return null;
  return (
    <View style={{ gap: 12 }}>
      <Text style={s.bold}>Paylaşılan çalışma planları</Text>
      {m.plans.map((p) => (
        <Button key={p.id} secondary label={p.name} run={() => m.edit(p)} />
      ))}
      {m.current && (
        <>
          <Text style={s.bold}>{m.current.name}</Text>
          <MapReview
            key={room + m.current.id}
            room={room}
            owner={profile.id}
            learner={m.current.id}
            large={large}
          />
          {planFields.map((f) => (
            <Choices
              key={f.id}
              field={f}
              data={{ ...defaults, ...m.current! }}
              choose={m.choose}
              large={large}
              teacher
            />
          ))}
          <Button label="Planı kaydet" disabled={m.busy} run={m.save} />
          <Button secondary label="Vazgeç" run={() => m.edit(null)} />
        </>
      )}
      {!!m.message && <Text>{m.message}</Text>}
    </View>
  );
}
const s = StyleSheet.create({
  panel: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#dce5de",
    borderRadius: 20,
    padding: 18,
    gap: 16,
  },
  row: { flexDirection: "row", gap: 8, alignItems: "center", flexWrap: "wrap" },
  bold: { fontWeight: "800", color: ink },
  option: { fontWeight: "700", color: pine, flexShrink: 1 },
  tag: { letterSpacing: 1.2, color: pine, fontWeight: "800", fontSize: 12 },
  chip: {
    backgroundColor: "#f7f9f6",
    minHeight: 44,
    minWidth: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: "#d6e0d9",
  },
  on: { backgroundColor: "#dbf4e9", borderColor: pine },
  note: { color: "#53655f", lineHeight: 22 },
  detail: {
    gap: 4,
    borderTopColor: "#e1e5de",
    borderTopWidth: 1,
    paddingTop: 10,
  },
  button: {
    backgroundColor: pine,
    borderRadius: 13,
    paddingHorizontal: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
});
