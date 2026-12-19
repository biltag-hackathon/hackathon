import {
  createContext,
  useContext,
  type ReactNode,
  type ComponentPropsWithRef,
} from "react";
import { Text as NativeText, StyleSheet } from "react-native";
import { useFonts } from "expo-font";
import { PlusJakartaSans_500Medium } from "@expo-google-fonts/plus-jakarta-sans/500Medium";
import { PlusJakartaSans_700Bold } from "@expo-google-fonts/plus-jakarta-sans/700Bold";
import { PlusJakartaSans_800ExtraBold } from "@expo-google-fonts/plus-jakarta-sans/800ExtraBold";
const Loaded = createContext(false);
export function Typography({ children }: { children: ReactNode }) {
  const [ready] = useFonts({
    JakartaMedium: PlusJakartaSans_500Medium,
    JakartaBold: PlusJakartaSans_700Bold,
    JakartaDisplay: PlusJakartaSans_800ExtraBold,
  });
  return <Loaded.Provider value={ready}>{children}</Loaded.Provider>;
}
export function Text({
  style,
  ...props
}: ComponentPropsWithRef<typeof NativeText>) {
  const ready = useContext(Loaded);
  const { fontWeight, fontFamily, fontSize } = StyleSheet.flatten(style) ?? {};
  const weight = fontWeight === "bold" ? 700 : Number(fontWeight);
  if (!ready || fontFamily || (!fontSize && !fontWeight))
    return <NativeText {...props} style={style} />;
  const family =
    weight >= 800
      ? "JakartaDisplay"
      : weight >= 600
        ? "JakartaBold"
        : "JakartaMedium";
  return (
    <NativeText
      {...props}
      style={[style, { fontFamily: family, fontWeight: "normal" }]}
    />
  );
}
