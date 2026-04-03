import { ScrollView, StyleSheet, Text, View } from "react-native";

import { mobileApi } from "../../lib/api";
import { ReportPreview } from "../../components/report-preview";
import { SectionCard } from "../../components/section-card";

export default function DashboardScreen() {
  const { reports, matches } = mobileApi.fallback;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <SectionCard eyebrow="Mobile Hub" title="Your campus recovery dashboard">
        <View style={styles.stats}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{reports.length}</Text>
            <Text style={styles.statLabel}>Reports</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{matches.length}</Text>
            <Text style={styles.statLabel}>Matches</Text>
          </View>
        </View>
      </SectionCard>

      <SectionCard eyebrow="Latest Reports" title="Recent campus listings">
        {reports.map((report) => (
          <ReportPreview key={report.id} report={report} />
        ))}
      </SectionCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F4EFE6" },
  container: { padding: 18, gap: 18 },
  stats: { flexDirection: "row", gap: 12 },
  statCard: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderRadius: 18,
    padding: 16
  },
  statNumber: { fontSize: 28, fontWeight: "900", color: "#0F766E" },
  statLabel: { color: "#6B7280", marginTop: 4 }
});
