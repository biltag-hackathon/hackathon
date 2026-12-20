// "LoRa alıcıdan al": connect to the home LoRa receiver board over Bluetooth,
// show its live status and download the verified PQR package into the phone.
// The task and protocol are described in donanim/lora-atlamali/MOBIL-GOREV.md.
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AccessibilityInfo,
  NativeModules,
  PermissionsAndroid,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { fromByteArray, toByteArray } from "base64-js";
import { CryptoDigestAlgorithm, digest } from "expo-crypto";
import { File, Paths } from "expo-file-system";
import { Bluetooth, RadioTower, X } from "lucide-react-native";
import type { BleManager, Device, Subscription } from "react-native-ble-plx";
import { Text } from "./type";
import {
  LORA_NOTIFY,
  LORA_PREFIX,
  LORA_SERVICE,
  LORA_WRITE,
  createLoraReader,
  statusText,
  toHex,
  type LoraStatus,
} from "./lora-protocol";

// The Bluetooth module exists only in an installed build (APK), not in Expo Go.
export const loraAvailable = !!NativeModules.BlePlx;
let shared: BleManager | null = null;
function manager(): BleManager {
  if (!shared) {
    const { BleManager: Manager } =
      require("react-native-ble-plx") as typeof import("react-native-ble-plx");
    shared = new Manager();
  }
  return shared;
}
const command = (s: string) =>
  fromByteArray(new TextEncoder().encode(s + "\n"));

async function permitted() {
  if (Platform.OS !== "android") return true;
  const P = PermissionsAndroid.PERMISSIONS;
  const wanted =
    Number(Platform.Version) >= 31
      ? [P.BLUETOOTH_SCAN, P.BLUETOOTH_CONNECT]
      : [P.ACCESS_FINE_LOCATION];
  const result = await PermissionsAndroid.requestMultiple(wanted);
  return wanted.every((p) => result[p] === PermissionsAndroid.RESULTS.GRANTED);
}

type Phase =
  "idle" | "scanning" | "connecting" | "connected" | "downloading" | "opening";
type Helpers = {
  font: (size?: number, bold?: boolean, color?: string) => object;
  button: (
    title: string,
    action: () => void,
    id: string,
    selected?: boolean,
    disabled?: boolean,
  ) => ReactNode;
  progress: (percent: number) => ReactNode;
  ink: string;
  pine: string;
};

export function LoraReceive({
  open,
  close,
  ui,
}: {
  // Opens the temporary .pqr through the existing PQR flow (inner media hash check).
  open: (uri: string) => Promise<void>;
  close: () => void;
  ui: Helpers;
}) {
  const { font, button, progress, ink, pine } = ui;
  const [phase, setPhase] = useState<Phase>("idle");
  const [devices, setDevices] = useState<Device[]>([]);
  const [device, setDevice] = useState<Device>();
  const [status, setStatus] = useState<LoraStatus>();
  const [download, setDownload] = useState<{ got: number; size: number }>();
  const [message, say] = useState("");
  const subscription = useRef<Subscription | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wanted = useRef(false);
  const linked = useRef<Device | null>(null);
  const closing = useRef(false);
  const retries = useRef(0);
  const started = useRef(0);
  const reader = useRef(
    createLoraReader((e) => {
      if (e.type === "status") setStatus(e.status);
      else if (e.type === "start") {
        setDownload({ got: 0, size: e.size });
        watchdog();
      } else if (e.type === "progress") {
        setDownload({ got: e.received, size: e.size });
        watchdog();
      } else if (e.type === "error") {
        stopWatchdog();
        wanted.current = false;
        setPhase("connected");
        setDownload(undefined);
        say(e.message);
      } else if (e.type === "file") {
        stopWatchdog();
        wanted.current = false;
        void finish(e.file.bytes, e.file.hash);
      }
    }),
  ).current;

  function stopWatchdog() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }
  // No bytes for 30 seconds during a download: drop it and let the user retry.
  function watchdog() {
    stopWatchdog();
    timer.current = setTimeout(() => {
      reader.reset();
      wanted.current = false;
      setDownload(undefined);
      setPhase("connected");
      say("30 saniyedir veri gelmedi. Tekrar dene.");
    }, 30000);
  }
  useEffect(() => {
    if (message) AccessibilityInfo.announceForAccessibility(message);
  }, [message]);
  useEffect(() => {
    if (status) AccessibilityInfo.announceForAccessibility(statusText(status));
  }, [status?.durum]);
  useEffect(
    () => () => {
      closing.current = true;
      stopWatchdog();
      subscription.current?.remove();
      if (loraAvailable) {
        manager().stopDeviceScan();
        void linked.current?.cancelConnection().catch(() => {});
      }
    },
    [],
  );

  async function finish(bytes: Uint8Array, hash: string) {
    setPhase("opening");
    try {
      const actual = toHex(
        await digest(
          CryptoDigestAlgorithm.SHA256,
          bytes as Uint8Array<ArrayBuffer>,
        ),
      );
      if (actual !== hash) throw Error("Paket özeti tutmadı.");
      const file = new File(Paths.cache, "lora-" + Date.now() + ".pqr");
      file.create();
      await file.write(bytes);
      say(
        "Paket doğrulandı · " +
          Math.round((Date.now() - started.current) / 1000) +
          " sn" +
          (status?.atlama ? " · " + status.atlama + " atlama" : ""),
      );
      await open(file.uri);
    } catch (e) {
      setPhase("connected");
      setDownload(undefined);
      say(
        (e instanceof Error ? e.message + " " : "") +
          "Dosya kaydedilmedi. Tekrar dene.",
      );
    }
  }

  async function scan() {
    say("");
    try {
      if (!(await permitted())) {
        say("Bluetooth izni verilmedi. Ayarlardan izin verip tekrar dene.");
        return;
      }
      const ble = manager();
      if ((await ble.state()) !== "PoweredOn") {
        say("Bluetooth kapalı. Telefonun Bluetooth'unu açıp tekrar dene.");
        return;
      }
      setDevices([]);
      setPhase("scanning");
      ble.startDeviceScan(null, null, (error, found) => {
        if (error) {
          say("Tarama yapılamadı: " + error.message);
          setPhase("idle");
          return;
        }
        if (
          found &&
          (found.name?.startsWith(LORA_PREFIX) ||
            found.localName?.startsWith(LORA_PREFIX) ||
            found.serviceUUIDs?.some((u) => u.toUpperCase() === LORA_SERVICE))
        )
          setDevices((list) =>
            list.some((d) => d.id === found.id) ? list : [...list, found],
          );
      });
      setTimeout(() => {
        ble.stopDeviceScan();
        setPhase((p) => (p === "scanning" ? "idle" : p));
      }, 12000);
    } catch {
      say("Bluetooth başlatılamadı.");
      setPhase("idle");
    }
  }

  async function connect(target: Device) {
    const ble = manager();
    ble.stopDeviceScan();
    setPhase("connecting");
    say("");
    try {
      let d = await ble.connectToDevice(target.id, { timeout: 15000 });
      if (Platform.OS === "android") d = await d.requestMTU(247);
      d = await d.discoverAllServicesAndCharacteristics();
      reader.reset();
      subscription.current?.remove();
      subscription.current = d.monitorCharacteristicForService(
        LORA_SERVICE,
        LORA_NOTIFY,
        (error, ch) => {
          if (error || !ch?.value) return;
          reader.push(toByteArray(ch.value));
        },
      );
      d.onDisconnected(() => {
        stopWatchdog();
        reader.reset();
        setDownload(undefined);
        linked.current = null;
        setDevice(undefined);
        setPhase("idle");
        if (closing.current) return;
        if (retries.current >= 3) {
          say("Bağlantı koptu. Kartı ara ile yeniden bağlan.");
          return;
        }
        retries.current++;
        say("Bağlantı koptu. Yeniden bağlanılıyor…");
        // Reconnect and, if a download was running, ask again from the start.
        setTimeout(() => void reconnect(target), 1500);
      });
      linked.current = d;
      retries.current = 0;
      setDevice(d);
      setPhase("connected");
      await d.writeCharacteristicWithResponseForService(
        LORA_SERVICE,
        LORA_WRITE,
        command("DURUM"),
      );
    } catch {
      setPhase("idle");
      say("Karta bağlanılamadı. Kart açık ve yakında mı?");
    }
  }
  async function reconnect(target: Device) {
    const retry = wanted.current;
    await connect(target);
    if (retry && linked.current) void take();
  }

  async function take() {
    const device = linked.current;
    if (!device) return;
    say("");
    wanted.current = true;
    started.current = Date.now();
    reader.reset();
    setDownload({ got: 0, size: status?.boyut ?? 0 });
    setPhase("downloading");
    watchdog();
    try {
      await device.writeCharacteristicWithResponseForService(
        LORA_SERVICE,
        LORA_WRITE,
        command("AL"),
      );
    } catch {
      stopWatchdog();
      setPhase("connected");
      setDownload(undefined);
      say("Komut gönderilemedi. Tekrar dene.");
    }
  }

  async function leave() {
    closing.current = true;
    stopWatchdog();
    wanted.current = false;
    subscription.current?.remove();
    if (loraAvailable) {
      manager().stopDeviceScan();
      await linked.current?.cancelConnection().catch(() => {});
    }
    close();
  }

  const pct = status?.toplam
    ? Math.round(((status.alinan ?? 0) / status.toplam) * 100)
    : 0;
  const dl =
    download && download.size
      ? Math.round((download.got / download.size) * 100)
      : 0;
  return (
    <View style={s.panel}>
      <View style={[s.row, { flexWrap: "nowrap" }]}>
        <RadioTower color={pine} size={26} />
        <Text accessibilityRole="header" style={[font(20, true), { flex: 1 }]}>
          LoRa alıcıdan al
        </Text>
        <Pressable
          testID="lora-close"
          accessibilityRole="button"
          accessibilityLabel="Kapat"
          onPress={() => void leave()}
          style={s.close}
        >
          <X size={20} color={ink} />
        </Pressable>
      </View>
      {!!message && (
        <Text accessibilityLiveRegion="polite" style={[font(15, true), s.note]}>
          {message}
        </Text>
      )}
      {!loraAvailable ? (
        <Text style={font(15)}>
          Bluetooth ile alma yalnızca telefona kurulu EşitAI uygulamasında (APK)
          çalışır. Expo Go'da kullanılamaz.
        </Text>
      ) : !device || phase === "scanning" || phase === "connecting" ? (
        <>
          <Text style={font(15)}>
            Evdeki LoRa alıcı kartı aç ve telefonu yakına getir. Kartın adı
            "EsitAI-LoRa-" ile başlar.
          </Text>
          {button(
            phase === "scanning"
              ? "Aranıyor…"
              : phase === "connecting"
                ? "Bağlanıyor…"
                : "Kartı ara",
            () => void scan(),
            "lora-scan",
            true,
            phase === "scanning" || phase === "connecting",
          )}
          {devices.map((d) => (
            <Pressable
              key={d.id}
              testID={"lora-device-" + d.id}
              accessibilityRole="button"
              accessibilityLabel={(d.name ?? d.localName ?? "Kart") + " bağlan"}
              onPress={() => void connect(d)}
              style={[s.row, s.device, { flexWrap: "nowrap" }]}
            >
              <Bluetooth color={pine} size={22} />
              <Text style={[font(16, true), { flex: 1 }]}>
                {d.name ?? d.localName ?? d.id}
              </Text>
              <Text style={font(14, false, "#52697a")}>Bağlan</Text>
            </Pressable>
          ))}
          {phase === "idle" && devices.length === 0 && (
            <Text style={font(14, false, "#52697a")}>
              Kart bulunamazsa Bluetooth'un açık olduğunu ve kartın yakında
              olduğunu kontrol et.
            </Text>
          )}
        </>
      ) : (
        <>
          <Text style={font(14, false, "#52697a")}>
            Bağlı: {device.name ?? device.localName ?? device.id}
          </Text>
          <View style={s.status}>
            <Text accessibilityLiveRegion="polite" style={font(17, true)}>
              {status ? statusText(status) : "Kart durumu bekleniyor…"}
            </Text>
            {!!status?.ad && (
              <Text style={font(15)}>
                {status.ad}
                {status.boyut
                  ? " · " + Math.max(1, Math.round(status.boyut / 1024)) + " KB"
                  : ""}
              </Text>
            )}
            {status?.durum === "aliniyor" && (
              <>
                {progress(pct)}
                <Text style={font(14)}>
                  %{pct} · {status.alinan}/{status.toplam} parça
                </Text>
              </>
            )}
            <Text style={font(14, false, "#52697a")}>
              {status?.atlama ? status.atlama + " atlama" : "Doğrudan bağlantı"}
              {status?.rssi !== undefined
                ? " · Sinyal " + Math.round(status.rssi) + " dBm"
                : ""}
              {status?.snr !== undefined ? " · SNR " + status.snr : ""}
            </Text>
          </View>
          {phase === "downloading" || phase === "opening" ? (
            <>
              <Text style={font(16, true)}>
                {phase === "opening"
                  ? "Doğrulanıyor ve açılıyor…"
                  : "Telefona alınıyor… %" + dl}
              </Text>
              {progress(phase === "opening" ? 100 : dl)}
            </>
          ) : (
            button(
              "Telefona al",
              () => void take(),
              "lora-take",
              true,
              status?.durum !== "dogrulandi",
            )
          )}
        </>
      )}
    </View>
  );
}
const s = StyleSheet.create({
  panel: {
    backgroundColor: "white",
    gap: 13,
    padding: 17,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: "#dce4ef",
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 10,
  },
  close: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#eef2f0",
  },
  note: { backgroundColor: "#e0f6ee", padding: 14, borderRadius: 12 },
  device: {
    minHeight: 56,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#bac8db",
  },
  status: {
    gap: 8,
    padding: 14,
    borderRadius: 14,
    backgroundColor: "#f1faf7",
  },
});
