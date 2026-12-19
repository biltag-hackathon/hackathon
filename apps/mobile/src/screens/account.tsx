import { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BookOpen, GraduationCap, Eye, EyeOff, X } from "lucide-react-native";
import * as SecureStore from "expo-secure-store";
import {
  accountClient,
  roles,
  useCredentials,
  type Profile,
} from "@esitai/shared/src/account";

// Keep session tokens in OS secure storage, including on devices with small item limits.
export const storage = {
  async getItem(key: string) {
    const total = Number(await SecureStore.getItemAsync(key));
    if (!total) return null;
    const parts = await Promise.all(
      Array.from({ length: total }, (_, i) =>
        SecureStore.getItemAsync(key + "." + i),
      ),
    );
    return parts.includes(null) ? null : decodeURIComponent(parts.join(""));
  },
  async setItem(key: string, value: string) {
    const previous = Number(await SecureStore.getItemAsync(key));
    const parts = encodeURIComponent(value).match(/.{1,1600}/g) ?? [];
    await SecureStore.deleteItemAsync(key);
    for (let i = 0; i < parts.length; i++)
      await SecureStore.setItemAsync(key + "." + i, parts[i]);
    for (let i = parts.length; i < previous; i++)
      await SecureStore.deleteItemAsync(key + "." + i);
    await SecureStore.setItemAsync(key, String(parts.length));
  },
  async removeItem(key: string) {
    const total = Number(await SecureStore.getItemAsync(key));
    await SecureStore.deleteItemAsync(key);
    for (let i = 0; i < total; i++)
      await SecureStore.deleteItemAsync(key + "." + i);
  },
};
export const client = accountClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL,
  process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  storage,
);
type Props = { profile: Profile | null; logout: () => Promise<void> };
export function Account(props: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable
        testID="account"
        accessibilityRole="button"
        onPress={() => setOpen(true)}
        style={c.pill}
      >
        <Text style={c.white}>
          {props.profile ? roles[props.profile.role] : "Giriş yap"}
        </Text>
      </Pressable>
      {open && <Form {...props} close={() => setOpen(false)} />}
    </>
  );
}
function Form({ profile, logout, close }: Props & { close: () => void }) {
  const form = useCredentials(client);
  const [visible, show] = useState(false);
  const title = form.register ? "Hesap oluştur" : "Giriş yap";
  return (
    <Modal
      animationType="slide"
      visible
      onRequestClose={() => {
        if (!form.busy) close();
      }}
    >
      <SafeAreaView style={{ flex: 1, backgroundColor: "#f9faf6" }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={c.page}
          >
            <View style={c.top}>
              <Text style={c.brand}>
                EşitAI · {profile ? roles[profile.role] : "Hesap"}
              </Text>
              <Pressable
                accessibilityLabel="Kapat"
                disabled={form.busy}
                onPress={close}
                style={c.icon}
              >
                <X color="#162f2c" />
              </Pressable>
            </View>
            {profile ? (
              <>
                <Text style={c.title}>{profile.display_name}</Text>
                <Text style={c.info}>{profile.email}</Text>
                <Text style={c.info}>
                  {profile.role === "student"
                    ? "En iyi puanların hesabınla eşitlenir."
                    : "Derslerim sekmesinden ders oluşturup sınıflarına atayabilirsin."}
                </Text>
                <Pressable
                  testID="logout"
                  accessibilityRole="button"
                  style={c.submit}
                  onPress={logout}
                >
                  <Text style={c.white}>Çıkış yap</Text>
                </Pressable>
              </>
            ) : (
              <>
                <Text style={c.title}>{title}</Text>
                <Text style={c.info}>
                  {form.register
                    ? "EşitAI’ı nasıl kullanacaksın?"
                    : "Öğrenci ve öğretmenler aynı ekranı kullanır."}
                </Text>
                {form.register && (
                  <>
                    <View style={c.top}>
                      {(["student", "teacher"] as const).map((role) => {
                        const selected = form.role === role;
                        const Icon =
                          role === "student" ? GraduationCap : BookOpen;
                        return (
                          <Pressable
                            key={role}
                            accessibilityRole="radio"
                            accessibilityState={{ checked: selected }}
                            style={[c.role, selected && c.selected]}
                            disabled={form.busy}
                            onPress={() => form.setRole(role)}
                          >
                            <Icon size={21} color="#07644e" />
                            <Text style={c.brand}>{roles[role]}</Text>
                          </Pressable>
                        );
                      })}
                    </View>
                    <Text style={c.label}>Ad soyad</Text>
                    <TextInput
                      accessibilityLabel="Ad soyad"
                      testID="name"
                      autoComplete="name"
                      style={c.input}
                      maxLength={60}
                      value={form.name}
                      onChangeText={form.setName}
                    />
                  </>
                )}
                <Text style={c.label}>E-posta</Text>
                <TextInput
                  accessibilityLabel="E-posta"
                  testID="email"
                  keyboardType="email-address"
                  autoCorrect={false}
                  autoCapitalize="none"
                  autoComplete="email"
                  style={c.input}
                  value={form.email}
                  onChangeText={form.setEmail}
                />
                <Text style={c.label}>Şifre</Text>
                <View>
                  <TextInput
                    accessibilityLabel="Şifre"
                    testID="password"
                    autoCapitalize="none"
                    autoCorrect={false}
                    secureTextEntry={!visible}
                    autoComplete={
                      form.register ? "new-password" : "current-password"
                    }
                    placeholder="En az 8 karakter"
                    placeholderTextColor="#657771"
                    style={[c.input, { paddingRight: 52 }]}
                    value={form.password}
                    onChangeText={form.setPassword}
                    onSubmitEditing={form.submit}
                  />
                  <Pressable
                    style={[c.icon, { position: "absolute", right: 2, top: 3 }]}
                    accessibilityLabel={
                      visible ? "Şifreyi gizle" : "Şifreyi göster"
                    }
                    onPress={() => show(!visible)}
                  >
                    {visible ? (
                      <EyeOff color="#07644e" />
                    ) : (
                      <Eye color="#07644e" />
                    )}
                  </Pressable>
                </View>
                {form.error && (
                  <Text accessibilityRole="alert" style={{ color: "#963311" }}>
                    {form.error}
                  </Text>
                )}
                {form.message && <Text style={c.info}>{form.message}</Text>}
                <Pressable
                  testID="submit"
                  accessibilityRole="button"
                  disabled={form.busy}
                  style={c.submit}
                  onPress={form.submit}
                >
                  <Text style={c.white}>
                    {form.busy ? "Lütfen bekle…" : title}
                  </Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  testID="switch"
                  disabled={form.busy}
                  style={{ padding: 12, alignItems: "center" }}
                  onPress={() => {
                    show(false);
                    form.toggle();
                  }}
                >
                  <Text style={c.brand}>
                    {form.register ? "Giriş yap" : "Kayıt ol"}
                  </Text>
                </Pressable>
              </>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}
const c = StyleSheet.create({
  page: {
    width: "100%",
    maxWidth: 500,
    alignSelf: "center",
    padding: 24,
    gap: 10,
  },
  title: {
    fontSize: 29,
    fontWeight: "800",
    letterSpacing: -1,
    color: "#162f2c",
  },
  top: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 8,
  },
  brand: { fontSize: 16, fontWeight: "700", color: "#07644e" },
  label: { fontSize: 15, fontWeight: "700", color: "#162f2c", marginTop: 6 },
  info: { fontSize: 16, color: "#51625c", lineHeight: 23 },
  pill: {
    backgroundColor: "#07644e",
    borderRadius: 13,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  white: { fontWeight: "700", fontSize: 15, color: "white" },
  submit: {
    backgroundColor: "#07644e",
    padding: 17,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 10,
  },
  icon: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  role: {
    flex: 1,
    gap: 6,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    minHeight: 54,
    borderRadius: 14,
    borderWidth: 1,
    backgroundColor: "white",
    borderColor: "#c2d3ca",
  },
  selected: {
    backgroundColor: "#def2e6",
    borderColor: "#07644e",
    borderWidth: 2,
  },
  input: {
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#bbc9c3",
    color: "#162f2c",
    paddingHorizontal: 14,
    minHeight: 52,
    fontSize: 16,
    backgroundColor: "white",
  },
});
