import { useRouter } from "expo-router";
import { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

import { mobileApi } from "../lib/api";
import { saveSession } from "../lib/session";

export default function AuthScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [registerForm, setRegisterForm] = useState({
    role: "student",
    name: "",
    email: "",
    phone: "",
    password: "",
    department: "",
    preferredLanguage: "en"
  });
  const [status, setStatus] = useState("Use your CU email and phone number to access the system.");

  const handleLogin = async () => {
    try {
      const auth = await mobileApi.login(identity, password);
      await saveSession(auth);
      setStatus(`Welcome back, ${auth.user.name}.`);
      router.replace("/dashboard");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Login failed.");
    }
  };

  const handleRegister = async () => {
    try {
      const auth = await mobileApi.register(registerForm);
      await saveSession(auth);
      setStatus(`Account created for ${auth.user.name}. Verify OTP next.`);
      router.replace("/dashboard");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Registration failed.");
    }
  };

  const handleOtpRequest = async () => {
    try {
      const result = await mobileApi.requestOtp(phone);
      setStatus(`OTP sent to ${result.maskedPhone}.`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "OTP request failed.");
    }
  };

  const handleOtpVerify = async () => {
    try {
      await mobileApi.verifyOtp(phone, otp);
      setStatus("Phone verification complete.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "OTP verification failed.");
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>Chandigarh University</Text>
          <Text style={styles.title}>Lost & Found</Text>
          <Text style={styles.subtitle}>Report items, match them intelligently, and return them safely.</Text>
        </View>

        <View style={styles.switchRow}>
          <TouchableOpacity
            style={[styles.switchButton, mode === "login" && styles.switchButtonActive]}
            onPress={() => setMode("login")}
          >
            <Text style={[styles.switchText, mode === "login" && styles.switchTextActive]}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.switchButton, mode === "register" && styles.switchButtonActive]}
            onPress={() => setMode("register")}
          >
            <Text style={[styles.switchText, mode === "register" && styles.switchTextActive]}>Register</Text>
          </TouchableOpacity>
        </View>

        {mode === "login" ? (
          <View style={styles.card}>
            <TextInput
              placeholder="University email or phone"
              style={styles.input}
              value={identity}
              onChangeText={setIdentity}
            />
            <TextInput placeholder="Password" secureTextEntry style={styles.input} value={password} onChangeText={setPassword} />
            <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
              <Text style={styles.primaryText}>Sign In</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.card}>
            {["name", "email", "phone", "department", "password"].map((field) => (
              <TextInput
                key={field}
                placeholder={field[0].toUpperCase() + field.slice(1)}
                secureTextEntry={field === "password"}
                style={styles.input}
                value={registerForm[field as keyof typeof registerForm] as string}
                onChangeText={(value) => setRegisterForm((state) => ({ ...state, [field]: value }))}
              />
            ))}
            <TouchableOpacity style={styles.primaryButton} onPress={handleRegister}>
              <Text style={styles.primaryText}>Create Account</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.card}>
          <Text style={styles.cardTitle}>OTP Verification</Text>
          <TextInput placeholder="Phone number" style={styles.input} value={phone} onChangeText={setPhone} />
          <TouchableOpacity style={styles.secondaryButton} onPress={handleOtpRequest}>
            <Text style={styles.secondaryText}>Send OTP</Text>
          </TouchableOpacity>
          <TextInput placeholder="OTP code" style={styles.input} value={otp} onChangeText={setOtp} />
          <TouchableOpacity style={styles.primaryButton} onPress={handleOtpVerify}>
            <Text style={styles.primaryText}>Verify OTP</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.notice}>
          <Text style={styles.noticeText}>{status}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F4EFE6" },
  container: { padding: 20, gap: 18 },
  hero: { paddingTop: 10, gap: 8 },
  eyebrow: { color: "#0F766E", textTransform: "uppercase", letterSpacing: 1.5, fontWeight: "800" },
  title: { fontSize: 40, fontWeight: "900", color: "#111827" },
  subtitle: { color: "#4B5563", lineHeight: 22 },
  switchRow: { flexDirection: "row", gap: 12 },
  switchButton: {
    flex: 1,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    alignItems: "center"
  },
  switchButtonActive: { backgroundColor: "#0F766E" },
  switchText: { color: "#0F766E", fontWeight: "700" },
  switchTextActive: { color: "#FFFFFF" },
  card: { backgroundColor: "#FFFFFF", borderRadius: 24, padding: 18, gap: 12 },
  input: { backgroundColor: "#F8FAFC", borderRadius: 16, paddingHorizontal: 14, paddingVertical: 14 },
  primaryButton: {
    backgroundColor: "#0F766E",
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center"
  },
  primaryText: { color: "#FFFFFF", fontWeight: "800" },
  secondaryButton: {
    backgroundColor: "#FFF1E8",
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center"
  },
  secondaryText: { color: "#F97316", fontWeight: "800" },
  notice: { backgroundColor: "#FFF7ED", borderRadius: 20, padding: 16 },
  noticeText: { color: "#9A3412" },
  cardTitle: { fontSize: 22, fontWeight: "800", color: "#111827" }
});
