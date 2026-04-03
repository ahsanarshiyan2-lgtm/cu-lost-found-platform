import type { ItemReport } from "@cu-lf/shared";
import { StyleSheet, Text, View } from "react-native";

export function ReportPreview({ report }: { report: ItemReport }) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.pill}>{report.type.toUpperCase()}</Text>
        <Text style={styles.pill}>{report.category}</Text>
      </View>
      <Text style={styles.title}>{report.itemName}</Text>
      <Text style={styles.description}>{report.description}</Text>
      <Text style={styles.meta}>{report.location.address}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 18,
    gap: 10
  },
  row: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap"
  },
  pill: {
    backgroundColor: "#E6FFFB",
    color: "#0F766E",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontWeight: "700",
    fontSize: 11
  },
  title: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111827"
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    color: "#4B5563"
  },
  meta: {
    color: "#6B7280"
  }
});
