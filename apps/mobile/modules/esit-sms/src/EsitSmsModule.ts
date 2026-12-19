import { NativeModule, requireOptionalNativeModule } from "expo";
import { PermissionsAndroid, Platform } from "react-native";

declare class EsitSmsModule extends NativeModule<{
  onCard: (event: { body: string }) => void;
  onShare: (event: { text: string }) => void;
}> {
  pilot: boolean;
  start(line: string): boolean;
  stop(): void;
  sendApproved(line: string, text: string): Promise<void>;
  /** Cards kept while the app was closed; reading them clears the store. */
  takeStored(): string[];
  /** Text shared to the app when it was opened from the share menu. */
  sharedText(): string | null;
  /** Card bodies from the gateway line in the SMS inbox, oldest first. */
  readInbox(line: string, since: number): Promise<string[]>;
}
const native =
  Platform.OS === "android"
    ? requireOptionalNativeModule<EsitSmsModule>("EsitSms")
    : null;
export const inbox = native?.pilot ? native : null;
/** Share-menu text, in every build: students can share an SMS card to the app. */
export const shares = native;
export async function direct(number: string, body: string) {
  if (!inbox) throw Error();
  const status = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.SEND_SMS,
  );
  if (status !== "granted") return "cancelled" as const;
  await inbox.sendApproved(number, body);
  return "unknown" as const;
}
/** Missed gateway cards from the inbox, after the student allows reading SMS. */
export async function missed(number: string, since = 0) {
  if (!inbox) return null;
  const status = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.READ_SMS,
  );
  if (status !== "granted") return null;
  return inbox.readInbox(number, since);
}
