import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { useRouter } from "expo-router";

import { SectionCard } from "../../components/section-card";
import { mobileApi } from "../../lib/api";
import { clearSession, loadSession } from "../../lib/session";

export default function ProfileScreen() {
  const router = useRouter();
  const [question, setQuestion] = useState("How do I prove I own an item?");
  const [answer, setAnswer] = useState("Ask the assistant about claims, reporting, or admin verification.");
  const user = mobileApi.fallback.user;

  const handleAsk = async () => {
    const session = await loadSession();
    if (!session) {
      setAnswer("Login first so the assistant can respond inside your secure session.");
      return;
    }

    try {
      const result = await mobileApi.askAssistant(session.accessToken, question);
      setAnswer(result.answer);
    } catch (error) {
      setAnswer(error instanceof Error ? error.message : "Assistant unavailable.");
    }
  };

  const handleLogout = async () => {
    await clearSession();
    router.replace("/auth");
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <SectionCard eyebrow="Profile" title={user.name}>
        <Text style={styles.meta}>{user.role.toUpperCase()} • {user.department}</Text>
        <View style={styles.metrics}>
          <View style={styles.metricCard}>
            <Text style={styles.metricNumber}>{user.trustScore}</Text>
            <Text style={styles.metricLabel}>Trust Score</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricNumber}>{user.verificationStatus}</Text>
            <Text style={styles.metricLabel}>Verification</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.secondaryButton} onPress={handleLogout}>
          <Text style={styles.secondaryText}>Logout</Text>
        </TouchableOpacity>
      </SectionCard>

      <SectionCard eyebrow="Assistant" title="Campus help bot">
        <TextInput style={styles.input} multiline value={question} onChangeText={setQuestion} />
        <TouchableOpacity style={styles.primaryButton} onPress={handleAsk}>
          <Text style={styles.primaryText}>Ask Assistant</Text>
        </TouchableOpacity>
        <View style={styles.notice}>
          <Text style={styles.noticeText}>{answer}</Text>
        </View>
      </SectionCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F4EFE6" },
  container: { padding: 18, gap: 18 },
  meta: { color: "#4B5563" },
  metrics: { flexDirection: "row", gap: 12 },
  metricCard: { flex: 1, backgroundColor: "#F8FAFC", borderRadius: 18, padding: 16 },
  metricNumber: { fontSize: 22, fontWeight: "900", color: "#0F766E" },
  metricLabel: { color: "#6B7280", marginTop: 6 },
  input: {
    minHeight: 100,
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 14,
    textAlignVertical: "top"
  },
  primaryButton: {
    backgroundColor: "#0F766E",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center"
  },
  primaryText: { color: "#FFFFFF", fontWeight: "800" },
  secondaryButton: {
    backgroundColor: "#FFF1E8",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center"
  },
  secondaryText: { color: "#F97316", fontWeight: "800" },
  notice: { backgroundColor: "#FFF7ED", borderRadius: 18, padding: 16 },
  noticeText: { color: "#9A3412" }
});
