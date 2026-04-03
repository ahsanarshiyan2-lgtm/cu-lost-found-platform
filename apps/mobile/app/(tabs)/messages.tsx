import { ScrollView, StyleSheet, Text, View } from "react-native";

import { mobileApi } from "../../lib/api";
import { SectionCard } from "../../components/section-card";

export default function MessagesScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <SectionCard eyebrow="Secure Chat" title="Finder-owner communication">
        {mobileApi.fallback.messages.map((message, index) => (
          <View key={message.id} style={[styles.bubble, index % 2 === 0 ? styles.self : styles.other]}>
            <Text style={styles.sender}>{message.senderName}</Text>
            <Text style={styles.body}>{message.body}</Text>
          </View>
        ))}
        <View style={styles.notice}>
          <Text style={styles.noticeText}>Phone numbers and email addresses are masked automatically in chat.</Text>
        </View>
      </SectionCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F4EFE6" },
  container: { padding: 18 },
  bubble: { borderRadius: 20, padding: 14, maxWidth: "88%", marginBottom: 12 },
  self: { backgroundColor: "#D1FAE5", alignSelf: "flex-end" },
  other: { backgroundColor: "#F8FAFC", alignSelf: "flex-start" },
  sender: { fontWeight: "800", marginBottom: 6, color: "#111827" },
  body: { color: "#374151", lineHeight: 20 },
  notice: { marginTop: 10, backgroundColor: "#FFF7ED", padding: 16, borderRadius: 18 },
  noticeText: { color: "#9A3412" }
});
