import type { PropsWithChildren } from "react";
import { StyleSheet, Text, View } from "react-native";

export function SectionCard({
  title,
  eyebrow,
  children
}: PropsWithChildren<{ title: string; eyebrow?: string }>) {
  return (
    <View style={styles.card}>
      {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 20,
    gap: 12,
    shadowColor: "#101828",
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3
  },
  eyebrow: {
    color: "#0F766E",
    textTransform: "uppercase",
    letterSpacing: 1.4,
    fontSize: 11,
    fontWeight: "700"
  },
  title: {
    color: "#111827",
    fontSize: 22,
    fontWeight: "800"
  }
});
