import { useState, useCallback, useEffect } from "react";
import {
  AppState,
  View,
  Pressable,
  Image,
  StyleSheet,
  Modal,
  ScrollView,
  useWindowDimensions,
  Platform,
} from "react-native";
import { requireNativeView } from "expo";
import { CameraView, useCameraPermissions } from "expo-camera";
import { activateKeepAwakeAsync, deactivateKeepAwake } from "expo-keep-awake";
import * as Picker from "expo-image-picker";
import { getDocumentAsync } from "expo-document-picker";
import { Asset, requestPermissionsAsync } from "expo-media-library";
import { useVideoPlayer, VideoView } from "expo-video";
import { shareAsync } from "expo-sharing";
import {
  Canvas,
  Skia,
  Image as QRImage,
  AlphaType,
  ColorType,
  FilterMode,
  MipmapMode,
  type SkImage,
} from "@shopify/react-native-skia";
import {
  ArrowLeft,
  Camera,
  ChevronDown,
  ChevronRight,
  FileImage,
  Images,
  RadioTower,
  Settings,
  ShieldCheck,
  X,
} from "lucide-react-native";
import { Text } from "./type";
import { LoraReceive } from "./lora";
import {
  encoder,
  nativeSink,
  nativePrepare,
  nativeJournal,
  nativeOpenPqr,
  savePqr,
} from "./optical-media";
import { toByteArray } from "base64-js";
import {
  initial,
  boardPreset,
  bytes,
  eta,
  densities,
  density,
  payload,
  mediaTypes,
} from "@esitai/shared/src/optical";
import {
  useOptical,
  mediaModes,
  type Mode,
} from "@esitai/shared/src/use-optical";
import type { Pixels } from "@esitai/shared/src/optical-display";
import type { Reader } from "@esitai/shared/src/reader";
const MultiCamera =
  encoder && (Platform.OS === "android" || encoder.binaryQR)
    ? requireNativeView<{
        style: typeof StyleSheet.absoluteFill;
        onCodes: (event: { nativeEvent: { texts: string[] } }) => void;
        onFailure: () => void;
      }>("EsitVideo")
    : null;
function Video({ uri }: { uri: string }) {
  const player = useVideoPlayer(uri);
  return (
    <VideoView
      player={player}
      style={c.preview}
      nativeControls
      contentFit="contain"
    />
  );
}
function Code({ image, limit }: { image: SkImage; limit: number }) {
  const [width, resize] = useState(0);
  const w = Math.min(width, (limit * image.width()) / image.height()),
    h = (w * image.height()) / image.width();
  return (
    <View
      style={{ width: "100%", alignItems: "center", backgroundColor: "white" }}
      onLayout={(e) => resize(e.nativeEvent.layout.width)}
    >
      {w > 0 && (
        <Canvas style={{ width: w, height: h }}>
          <QRImage
            image={image}
            fit="fill"
            x={0}
            y={0}
            width={w}
            height={h}
            sampling={{ filter: FilterMode.Nearest, mipmap: MipmapMode.None }}
          />
        </Canvas>
      )}
    </View>
  );
}
export default function Optical({
  back,
  r,
  top,
}: {
  back: () => void;
  r: Reader;
  top: () => void;
}) {
  const { height, width: screenWidth, scale } = useWindowDimensions();
  const [image, setImage] = useState<SkImage>();
  const paint = useCallback(({ width, height, data }: Pixels) => {
    const frame = Skia.Image.MakeImage(
      {
        width,
        height,
        colorType: ColorType.RGBA_8888,
        alphaType: AlphaType.Opaque,
      },
      Skia.Data.fromBytes(data),
      width * 4,
    );
    if (!frame) throw Error("QR görüntüsü oluşturulamadı.");
    setImage(frame);
  }, []);
  const t = useOptical(nativeSink, paint, nativeJournal),
    { media, config, change } = t;
  const [choice, choose] = useState<Picker.ImagePickerAsset>();
  const [mode, setMode] = useState<Mode>(0),
    [wide, expand] = useState(false),
    [advanced, showAdvanced] = useState(false),
    [liveSettings, showLive] = useState(false),
    [lora, showLora] = useState(false);
  const [message, note] = useState("");
  const [saving, setSaving] = useState<number>();
  const [permission, request] = useCameraPermissions();
  const movie = choice?.type === "video",
    canCompress = !movie || !!encoder;
  const ink = r.contrast ? "#000" : "#162141",
    pine = r.contrast ? "#000" : "#00685e";
  const font = (size = 15, bold = false, color = ink) => ({
    fontSize: size * (r.large ? 1.2 : 1),
    lineHeight: Math.ceil(
      size * (r.large ? 1.2 : 1) * (r.spacing ? 1.84 : 1.48),
    ),
    fontWeight: bold ? ("800" as const) : ("500" as const),
    color,
  });
  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "background") {
        t.pauseScan();
        t.play(false);
        expand(false);
      }
    });
    return () => sub.remove();
  }, []);
  useEffect(() => {
    if (!t.playing && !t.scanning) return;
    const tag = "esitai-qr";
    void activateKeepAwakeAsync(tag).catch(() => {});
    return () => {
      void deactivateKeepAwake(tag).catch(() => {});
    };
  }, [t.playing, t.scanning]);
  function reset() {
    t.reset();
    top();
    setImage(undefined);
    setMode(0);
    choose(undefined);
    expand(false);
    note("");
  }
  async function pick() {
    try {
      const result = await Picker.launchImageLibraryAsync({
        mediaTypes: ["images", "videos"],
        allowsEditing: false,
        quality: 1,
        preferredAssetRepresentationMode:
          Picker.UIImagePickerPreferredAssetRepresentationMode.Current,
      });
      if (result.canceled) return;
      reset();
      const file = result.assets[0];
      choose(file);
      setMode(file.type === "video" && !encoder ? 1 : 0);
    } catch {
      note("Dosya açılamadı. Cihaza kayıtlı bir dosya seç.");
    }
  }
  async function pickPqr() {
    try {
      const selection = await getDocumentAsync({
        type: "*/*",
        copyToCacheDirectory: true,
        multiple: false,
      });
      if (selection.canceled) return;
      reset();
      await t.prepare((signal, progress) =>
        nativeOpenPqr(selection.assets[0].uri, signal, progress),
      );
    } catch {
      note("PQR dosyası açılamadı.");
    }
  }
  async function exportPqr() {
    if (!media || saving !== undefined) return;
    setSaving(0);
    note("");
    try {
      note(await savePqr(media, config, setSaving));
    } catch (e) {
      if (!/cancel/i.test(String(e)))
        note("PQR kaydedilemedi. Boş alanı ve klasör iznini kontrol et.");
    } finally {
      setSaving(undefined);
    }
  }
  async function scan() {
    try {
      if (!permission?.granted && !(await request()).granted) {
        note("Kamera izni gerekiyor. Ayarlardan EşitAI için kamerayı aç.");
        return;
      }
      note("");
      top();
      t.startScan();
    } catch {
      note("Kamera açılamadı. İzinleri kontrol et.");
    }
  }
  async function save() {
    if (!media) return;
    try {
      if (
        (Platform.OS === "ios" || Number(Platform.Version) < 29) &&
        !(await requestPermissionsAsync(true)).granted
      ) {
        note("Galeriye ekleme izni gerekiyor.");
        return;
      }
      await Asset.create(media.uri);
      note("Galeriye kaydedildi.");
    } catch {
      note(
        "Galeri bu biçimi kaydedemedi. Paylaş ile dosyalara kaydedebilirsin.",
      );
    }
  }
  const button = (
    title: string,
    action: () => void,
    id: string,
    selected = false,
    disabled = false,
  ) => (
    <Pressable
      key={id}
      testID={"qr-" + id}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={action}
      style={({ pressed }) => [
        c.button,
        {
          minHeight: r.targets ? 58 : 46,
          backgroundColor: selected ? pine : "white",
          borderColor: selected ? pine : "#bac8db",
          opacity: disabled ? 0.45 : pressed ? 0.8 : 1,
        },
      ]}
    >
      <Text
        style={[
          font(14, true, selected ? "white" : ink),
          { textAlign: "center" },
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
  const title = (s: string) => (
    <Text accessibilityRole="header" style={font(21, true)}>
      {s}
    </Text>
  );
  const label = (s: string) => <Text style={font()}>{s}</Text>;
  const progress = (percent: number) => (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: percent }}
      style={c.meter}
    >
      <View
        style={{
          height: 10,
          width: (percent + "%") as `${number}%`,
          backgroundColor: pine,
        }}
      />
    </View>
  );
  // Numbered step card: one clear section per decision.
  const step = (n: number, name: string, body: React.ReactNode) => (
    <View style={c.panel}>
      <View style={[c.row, { flexWrap: "nowrap", gap: 10 }]}>
        <View style={c.badge}>
          <Text style={font(15, true, "white")}>{n}</Text>
        </View>
        <Text accessibilityRole="header" style={[font(18, true), { flex: 1 }]}>
          {name}
        </Text>
      </View>
      {body}
    </View>
  );
  const same = (p: typeof initial) =>
    !t.auto &&
    config.lanes === p.lanes &&
    config.fps === p.fps &&
    config.width === p.width;
  const screenKind = t.auto
    ? "auto"
    : same(initial)
      ? "phone"
      : same(boardPreset)
        ? "board"
        : undefined;
  const one = { flexWrap: "nowrap" as const };
  const presets = (
    <>
      <View style={[c.row, one]}>
        {button(
          "Telefon",
          () => change(initial),
          "phone",
          screenKind === "phone",
        )}
        {button(
          "Akıllı tahta",
          () => change(boardPreset),
          "board",
          screenKind === "board",
        )}
        {button(
          "Otomatik",
          () => t.calibrate(Math.min(screenWidth - 64, height * 0.7) * scale),
          "auto",
          screenKind === "auto",
        )}
      </View>
      {label(
        screenKind === "phone"
          ? "Telefon: tek QR, normal hız. Yakından taramak için en güvenli seçim."
          : screenKind === "board"
            ? "Akıllı tahta: 4 QR, hızlı. Büyük ekranda sınıfa yayın için."
            : screenKind === "auto"
              ? "Otomatik: hız, alıcıların okuyabildiği kadar ayarlanır."
              : "Özel ayar kullanılıyor. Hazır ayara dönmek için birini seç.",
      )}
    </>
  );
  const controls = (
    <View style={[c.panel, { gap: 10 }]}>
      <Pressable
        testID="qr-advanced"
        accessibilityRole="button"
        accessibilityState={{ expanded: advanced }}
        onPress={() => showAdvanced(!advanced)}
        style={[c.row, { flexWrap: "nowrap", minHeight: 44 }]}
      >
        <Text style={[font(16, true), { flex: 1 }]}>Gelişmiş ayarlar</Text>
        {advanced ? (
          <ChevronDown size={20} color={ink} />
        ) : (
          <ChevronRight size={20} color={ink} />
        )}
      </Pressable>
      {advanced && (
        <>
          <Text style={font(15, true)}>Hız</Text>
          <View style={[c.row, one]}>
            {(
              [
                ["Yavaş", 4],
                ["Normal", 8],
                ["Hızlı", 15],
              ] as const
            ).map(([name, fps]) =>
              button(
                name,
                () => change({ fps }),
                "fps-" + fps,
                config.fps === fps,
              ),
            )}
          </View>
          <Text style={font(15, true)}>Aynı anda QR sayısı</Text>
          <View style={[c.row, one]}>
            {([1, 2, 4] as const).map((lanes) =>
              button(
                String(lanes),
                () => change({ lanes }),
                "lanes-" + lanes,
                lanes === config.lanes,
              ),
            )}
          </View>
          <Text style={font(15, true)}>QR yoğunluğu</Text>
          <View style={[c.row, one]}>
            {density.map((width, i) =>
              button(
                ["Seyrek", "Orta", "Sık", "En sık"][i] ?? densities[i],
                () => change({ width }),
                "density-" + width,
                width === config.width,
              ),
            )}
          </View>
          <Text style={font(13, false, "#52697a")}>
            Sık QR daha hızlı aktarır ama eski kameralar zor okur.
          </Text>
          <Text style={font(15, true)}>Uyumluluk</Text>
          <View style={[c.row, one]}>
            {button(
              "Her cihaz",
              () => change({ binary: false }),
              "compatible",
              !config.binary,
            )}
            {button(
              "Daha hızlı",
              () => change({ binary: true }),
              "binary",
              !!config.binary,
            )}
          </View>
          <Text style={font(13, false, "#52697a")}>
            {config.binary
              ? "Daha hızlı mod yalnızca güncel EşitAI uygulamasıyla okunur. "
              : ""}
            Ayar değişirse alıcılar baştan taramalı.
          </Text>
        </>
      )}
    </View>
  );
  const show = (
    <>
      {image && (
        <Code image={image} limit={wide ? height * 0.7 : height * 0.54} />
      )}
      {progress(
        t.stats.first
          ? Math.round(
              (Math.min(t.head.index, t.stats.first) / t.stats.first) * 100,
            )
          : 0,
      )}
      <Text style={font(15, true, wide ? "white" : ink)}>
        {!t.playing
          ? "Duraklatıldı"
          : t.head.index >= t.stats.first
            ? "Gönderildi, eksik parçalar tamamlanıyor"
            : "≈ " +
              eta(
                (t.stats.first - t.head.index) /
                  Math.max(1, config.lanes * (t.head.fps || config.fps)),
              ) +
              " kaldı"}
      </Text>
      <View style={[c.row, one]}>
        {button(
          t.playing ? "Duraklat" : "Devam et",
          () => t.play(!t.playing),
          "pause",
        )}
        {button(wide ? "Küçült" : "Büyüt", () => expand(!wide), "expand")}
        {!wide && (
          <Pressable
            testID="qr-live-settings"
            accessibilityRole="button"
            accessibilityLabel="Yayın ayarları"
            onPress={() => showLive(true)}
            style={({ pressed }) => [
              c.button,
              c.row,
              one,
              {
                gap: 6,
                minHeight: r.targets ? 58 : 46,
                backgroundColor: "#e1f6ed",
                borderColor: "#e1f6ed",
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Settings size={18} color={pine} />
            <Text style={font(14, true, pine)}>Ayarlar</Text>
          </Pressable>
        )}
      </View>
    </>
  );
  return (
    <>
      <View style={[c.row, { flexWrap: "nowrap", gap: 6 }]}>
        <Pressable
          testID="qr-back"
          accessibilityRole="button"
          accessibilityLabel="Geri, Derslerim"
          onPress={back}
          style={c.back}
        >
          <ArrowLeft size={24} color={ink} />
        </Pressable>
        {title("QR ile aktar")}
      </View>
      {!!(t.error || message) && (
        <Text accessibilityLiveRegion="polite" style={[font(15, true), c.note]}>
          {t.error || message}
        </Text>
      )}
      {t.progress !== undefined ? (
        <View style={c.panel}>
          {title("Dosya hazırlanıyor")}
          {progress(Math.round(t.progress * 100))}
          {button("İptal", reset, "cancel")}
        </View>
      ) : t.scanning || t.reading ? (
        <View style={c.panel}>
          {t.scanning && (
            <View style={c.camera}>
              {MultiCamera ? (
                <MultiCamera
                  style={StyleSheet.absoluteFill}
                  onCodes={(e) => {
                    for (const text of e.nativeEvent.texts)
                      void t.accept(
                        text.startsWith("B:")
                          ? toByteArray(text.slice(2))
                          : text,
                      );
                  }}
                  onFailure={() =>
                    t.cameraError("Kamera açılamadı. İzinleri kontrol et.")
                  }
                />
              ) : (
                <CameraView
                  style={StyleSheet.absoluteFill}
                  facing="back"
                  barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
                  onBarcodeScanned={(e) => {
                    void t.accept(e.data);
                  }}
                  onMountError={() =>
                    t.cameraError("Kamera açılamadı. İzinleri kontrol et.")
                  }
                />
              )}
              <View pointerEvents="none" style={c.frame} />
            </View>
          )}
          {title("Alınıyor · %" + t.percent)}
          {progress(t.percent)}
          {label(t.status)}
          {!!t.metrics && label(t.metrics)}
          {label(t.advice)}
          {!encoder?.binaryQR &&
            label("Bu kamera için göndericide Uyumlu biçimini seç.")}
          {button(
            t.scanning ? "Duraklat" : "Taramaya devam et",
            t.scanning ? t.pauseScan : scan,
            "scan-toggle",
            true,
          )}
          {button("Taramayı sıfırla", reset, "reset")}
        </View>
      ) : media ? (
        <>
          <View style={c.panel}>
            {t.received ? (
              <>
                <ShieldCheck color={pine} />
                {title("Dosya doğrulandı")}
                {mediaTypes[media.ext].startsWith("video") ? (
                  <Video uri={media.uri} />
                ) : (
                  <Image
                    resizeMode="contain"
                    style={c.preview}
                    source={{ uri: media.uri }}
                  />
                )}
                {label(
                  media.ext.toUpperCase() +
                    " · " +
                    bytes(media.size) +
                    " · SHA-256 eşleşti",
                )}
                {button("Galeriye kaydet", save, "save", true)}
                {button(
                  "Paylaş",
                  () =>
                    void shareAsync(media.uri).catch(() =>
                      note("Paylaşım açılamadı."),
                    ),
                  "share",
                )}
                {button(
                  media.pqr ? "Yayını başlat" : "Yeniden yayınla",
                  () => {
                    note("");
                    t.rebroadcast();
                  },
                  "repeat",
                )}
              </>
            ) : (
              <>
                {wide ? (
                  <Modal visible onRequestClose={() => expand(false)}>
                    <View style={c.wide}>{show}</View>
                  </Modal>
                ) : (
                  show
                )}
                {label(
                  "Dosya boyutu " +
                    bytes(media.size) +
                    (choice?.fileSize && choice.fileSize > media.size
                      ? " (%" +
                        Math.round((1 - media.size / choice.fileSize) * 100) +
                        " küçüldü)"
                      : "") +
                    ". Ekranı gören herkes dosyayı alabilir.",
                )}
              </>
            )}
            <View style={c.row}>
              {button(
                saving === undefined
                  ? "Dosya olarak kaydet"
                  : "Kaydediliyor · %" + Math.round(saving * 100),
                exportPqr,
                "pqr-save",
                false,
                saving !== undefined,
              )}
              {button(
                t.received ? "Kapat" : "Yayını bitir",
                reset,
                "end",
                false,
                saving !== undefined,
              )}
            </View>
          </View>
          <Modal
            visible={!t.received && liveSettings}
            transparent
            animationType="fade"
            onRequestClose={() => showLive(false)}
          >
            <View style={c.dim}>
              <Pressable
                accessibilityLabel="Kapat"
                style={StyleSheet.absoluteFill}
                onPress={() => showLive(false)}
              />
              <View accessibilityViewIsModal style={c.dialog}>
                <View style={[c.row, one]}>
                  <Settings size={22} color={pine} />
                  <Text
                    accessibilityRole="header"
                    style={[font(19, true), { flex: 1 }]}
                  >
                    Yayın ayarları
                  </Text>
                  <Pressable
                    testID="qr-live-close"
                    accessibilityRole="button"
                    accessibilityLabel="Kapat"
                    onPress={() => showLive(false)}
                    style={c.close}
                  >
                    <X size={20} color={ink} />
                  </Pressable>
                </View>
                <ScrollView contentContainerStyle={{ gap: 12 }}>
                  <Text style={font(15, true)}>Ekran türü</Text>
                  {presets}
                  {controls}
                </ScrollView>
                {button("Tamam", () => showLive(false), "live-done", true)}
              </View>
            </View>
          </Modal>
        </>
      ) : choice ? (
        <>
          {step(
            1,
            "Dosya",
            <View style={[c.row, { flexWrap: "nowrap", gap: 12 }]}>
              <View style={c.fileIcon}>
                <FileImage color={pine} size={24} />
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <Text numberOfLines={1} style={font(16, true)}>
                  {choice.fileName || "Seçilen dosya"}
                </Text>
                {!!choice.fileSize && (
                  <Text style={font(14, false, "#52697a")}>
                    {bytes(choice.fileSize)}
                  </Text>
                )}
              </View>
              <Pressable
                testID="qr-change"
                accessibilityRole="button"
                onPress={reset}
                style={{ minHeight: 44, justifyContent: "center" }}
              >
                <Text style={font(14, true, pine)}>Değiştir</Text>
              </Pressable>
            </View>,
          )}
          {step(
            2,
            "Boyut",
            <>
              <View style={movie ? c.row : [c.row, one]}>
                {mediaModes(movie).map((m, i) =>
                  button(
                    m,
                    () => setMode(i as Mode),
                    "mode-" + i,
                    mode === i,
                    (!canCompress && i !== 1) ||
                      (i === 3 && !encoder?.lessonVideo),
                  ),
                )}
              </View>
              {label(
                !canCompress
                  ? "Expo Go videoyu orijinal boyutta gönderir."
                  : mode === 3
                    ? "Tahta ve slayt videoları için: çok küçülür, hızlı hareketler kesik görünebilir."
                    : mode === 1
                      ? "Dosya aynen gönderilir."
                      : mode === 2
                        ? "En küçük kopya, en hızlı aktarım."
                        : "Önerilen: dosya küçültülür, aktarım hızlanır.",
              )}
              {movie &&
                encoder &&
                !encoder.lessonVideo &&
                label("Ders videosu için EşitAI uygulamasını güncelle.")}
            </>,
          )}
          {step(3, "Ekran türü", presets)}
          {controls}
          <Pressable
            testID="qr-start"
            accessibilityRole="button"
            onPress={() => {
              top();
              void t.prepare((signal) => nativePrepare(choice, mode, signal));
            }}
            style={({ pressed }) => [c.start, { opacity: pressed ? 0.8 : 1 }]}
          >
            <Text style={font(18, true, "white")}>Yayını başlat</Text>
          </Pressable>
        </>
      ) : lora ? (
        <LoraReceive
          close={() => showLora(false)}
          open={async (uri) => {
            showLora(false);
            reset();
            await t.prepare((signal, progress) =>
              nativeOpenPqr(uri, signal, progress),
            );
          }}
          ui={{ font, button, progress, ink, pine }}
        />
      ) : (
        <>
          {label(
            "İnternet gerekmez. Tek ekrandan tüm sınıfa fotoğraf veya sesli video gönder.",
          )}
          <View style={c.panel}>
            <Images color={pine} size={30} />
            {title("Gönder")}
            {label(
              "Öğrenciler aynı anda veya farklı zamanlarda yayına katılabilir.",
            )}
            {button("Fotoğraf veya video seç", pick, "pick", true)}
            {button("PQR aç", pickPqr, "pqr-open")}
            {label(
              "PQR, dosyayı ve yayın ayarlarını saklar. İnternetsiz tekrar açabilirsin.",
            )}
          </View>
          <View style={[c.panel, { backgroundColor: "#1c2959" }]}>
            <Camera color="#b3f7e7" size={30} />
            <Text style={font(21, true, "white")}>Al</Text>
            <Text style={font(15, false, "white")}>
              Yarım kalan aktarımı sürdürmek için aynı yayını tekrar tara.
              Paketler cihazda tutulur. Yeni bir dosya tarayınca önceki kayıt
              silinir.
            </Text>
            {button("Kamerayı aç", scan, "scan")}
          </View>
          <View style={c.panel}>
            <RadioTower color={pine} size={30} />
            {title("LoRa alıcıdan al")}
            {label(
              "Öğretmenin LoRa ile gönderdiği dersi evdeki alıcı karttan Bluetooth ile telefona al.",
            )}
            {button("LoRa alıcıya bağlan", () => showLora(true), "lora-open")}
          </View>
          {label("Ekranı gören herkes dosyayı alabilir.")}
        </>
      )}
    </>
  );
}
const c = StyleSheet.create({
  panel: {
    backgroundColor: "white",
    gap: 13,
    padding: 17,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: "#dce4ef",
  },
  preview: {
    width: "100%",
    aspectRatio: 1.25,
    borderRadius: 16,
    backgroundColor: "#12213b",
  },
  camera: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 16,
    backgroundColor: "#12213b",
    overflow: "hidden",
  },
  frame: {
    position: "absolute",
    top: "8%",
    left: "8%",
    right: "8%",
    bottom: "8%",
    borderColor: "#92fbd6",
    borderWidth: 2,
    borderRadius: 18,
  },
  wide: {
    flex: 1,
    backgroundColor: "#121d3d",
    gap: 12,
    padding: 14,
    justifyContent: "center",
  },
  row: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 8 },
  button: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 13,
    borderWidth: 1,
  },
  note: { backgroundColor: "#e0f6ee", padding: 14, borderRadius: 12 },
  dim: {
    flex: 1,
    backgroundColor: "rgba(10,30,28,0.5)",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  dialog: {
    width: "100%",
    maxWidth: 440,
    maxHeight: "85%",
    backgroundColor: "white",
    borderRadius: 24,
    padding: 18,
    gap: 14,
  },
  close: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#eef2f0",
  },
  badge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#00685e",
    alignItems: "center",
    justifyContent: "center",
  },
  back: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  fileIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#e1f6ed",
    alignItems: "center",
    justifyContent: "center",
  },
  start: {
    minHeight: 58,
    borderRadius: 18,
    backgroundColor: "#00685e",
    alignItems: "center",
    justifyContent: "center",
  },
  meter: {
    height: 10,
    borderRadius: 8,
    backgroundColor: "#e1eaf5",
    overflow: "hidden",
  },
});
