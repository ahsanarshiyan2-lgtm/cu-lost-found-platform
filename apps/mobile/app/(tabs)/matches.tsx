import { ScrollView, StyleSheet, Text, View } from "react-native";

import { mobileApi } from "../../lib/api";
import { SectionCard } from "../../components/section-card";

export default function MatchesScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <SectionCard eyebrow="Smart Match" title="AI-ranked candidate returns">
        {mobileApi.fallback.matches.map((match) => (
          <View key={match.id} style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.title}>Match confidence</Text>
              <Text style={styles.score}>{Math.round(match.score * 100)}%</Text>
            </View>
            <View style={styles.bar}>
              <View style={[styles.fill, { width: `${Math.round(match.score * 100)}%` }]} />
            </View>
            <Text style={styles.text}>{match.explanation}</Text>
            <Text style={styles.meta}>
              Text {Math.round(match.scoreBreakdown.text * 100)} | Image {Math.round(match.scoreBreakdown.image * 100)} |
              Location {Math.round(match.scoreBreakdown.location * 100)}
            </Text>
          </View>
        ))}
      </SectionCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F4EFE6" },
  container: { padding: 18 },
  card: { backgroundColor: "#F8FAFC", borderRadius: 18, padding: 16, gap: 10 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  title: { fontWeight: "800", color: "#111827" },
  score: { color: "#0F766E", fontWeight: "900" },
  bar: { height: 10, borderRadius: 999, backgroundColor: "#D1FAE5", overflow: "hidden" },
  fill: { height: "100%", backgroundColor: "#0F766E" },
  text: { color: "#374151", lineHeight: 20 },
  meta: { color: "#6B7280", fontSize: 12 }
});
