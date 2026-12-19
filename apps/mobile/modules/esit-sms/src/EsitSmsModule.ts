import { NativeModule, requireOptionalNativeModule } from "expo";
import { PermissionsAndroid, Platform } from "react-native";

declare class EsitSmsModule extends NativeModule<{
  onCard: (event: { body: string }) => void;
}> {
  pilot: boolean;
  start(line: string): boolean;
  stop(): void;
  sendApproved(line: string, text: string): Promise<void>;
}
const native =
  Platform.OS === "android"
    ? requireOptionalNativeModule<EsitSmsModule>("EsitSms")
    : null;
export const inbox = native?.pilot ? native : null;
export async function direct(number: string, body: string) {
  if (!inbox) throw Error();
  const status = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.SEND_SMS,
  );
  if (status !== "granted") return "cancelled" as const;
  await inbox.sendApproved(number, body);
  return "unknown" as const;
}
