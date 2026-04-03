import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import MapView, { Marker } from "react-native-maps";

import { CAMPUS_LOCATIONS, ITEM_CATEGORIES } from "@cu-lf/shared";

import { SectionCard } from "../../components/section-card";
import { mobileApi } from "../../lib/api";
import { loadSession } from "../../lib/session";

export default function ReportScreen() {
  const [form, setForm] = useState({
    type: "lost",
    itemName: "",
    category: ITEM_CATEGORIES[0],
    description: "",
    date: new Date().toISOString(),
    location: CAMPUS_LOCATIONS[0],
    imageUrls: ""
  });
  const [status, setStatus] = useState("Add a few details, then let AI refine the category and description.");

  const askAi = async () => {
    const session = await loadSession();
    if (!session) {
      setStatus("Login first so AI suggestions can be tied to your secure account.");
      return;
    }

    try {
      const result = await mobileApi.askAi(session.accessToken, {
        itemName: form.itemName,
        description: form.description,
        imageUrls: form.imageUrls.split("\n").filter(Boolean)
      });
      setForm((state) => ({
        ...state,
        category: result.category || state.category,
        description: result.refinedDescription || state.description
      }));
      setStatus(result.summary ?? "AI suggestions applied.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "AI suggestion failed.");
    }
  };

  const submit = async () => {
    const session = await loadSession();
    if (!session) {
      setStatus("Please login before reporting an item.");
      return;
    }

    try {
      await mobileApi.submitReport(session.accessToken, {
        type: form.type,
        itemName: form.itemName,
        category: form.category,
        description: form.description,
        date: form.date,
        location: {
          latitude: form.location.latitude,
          longitude: form.location.longitude,
          address: form.location.label
        },
        imageUrls: form.imageUrls.split("\n").filter(Boolean)
      });
      setStatus("Report submitted successfully. Admin review and smart matching are now in progress.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Submission failed.");
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <SectionCard eyebrow="Report" title="Lost or found item">
        <View style={styles.segmentRow}>
          {["lost", "found"].map((type) => (
            <TouchableOpacity
              key={type}
              style={[styles.segment, form.type === type && styles.segmentActive]}
              onPress={() => setForm((state) => ({ ...state, type }))}
            >
              <Text style={[styles.segmentText, form.type === type && styles.segmentTextActive]}>{type.toUpperCase()}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TextInput placeholder="Item name" style={styles.input} value={form.itemName} onChangeText={(value) => setForm((state) => ({ ...state, itemName: value }))} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
          {ITEM_CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category}
              style={[styles.categoryChip, form.category === category && styles.categoryChipActive]}
              onPress={() => setForm((state) => ({ ...state, category }))}
            >
              <Text style={[styles.categoryText, form.category === category && styles.categoryTextActive]}>{category}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <TextInput
          placeholder="Detailed description"
          style={[styles.input, styles.multiline]}
          multiline
          value={form.description}
          onChangeText={(value) => setForm((state) => ({ ...state, description: value }))}
        />
        <TextInput
          placeholder="Image URLs, one per line"
          style={[styles.input, styles.multiline]}
          multiline
          value={form.imageUrls}
          onChangeText={(value) => setForm((state) => ({ ...state, imageUrls: value }))}
        />
      </SectionCard>

      <SectionCard eyebrow="Location" title={form.location.label}>
        <MapView
          style={styles.map}
          region={{
            latitude: form.location.latitude,
            longitude: form.location.longitude,
            latitudeDelta: 0.004,
            longitudeDelta: 0.004
          }}
        >
          <Marker coordinate={{ latitude: form.location.latitude, longitude: form.location.longitude }} />
        </MapView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
          {CAMPUS_LOCATIONS.map((entry) => (
            <TouchableOpacity
              key={entry.label}
              style={[styles.categoryChip, form.location.label === entry.label && styles.categoryChipActive]}
              onPress={() => setForm((state) => ({ ...state, location: entry }))}
            >
              <Text style={[styles.categoryText, form.location.label === entry.label && styles.categoryTextActive]}>
                {entry.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </SectionCard>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.secondaryButton} onPress={askAi}>
          <Text style={styles.secondaryText}>Suggest with AI</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.primaryButton} onPress={submit}>
          <Text style={styles.primaryText}>Submit</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.notice}>
        <Text style={styles.noticeText}>{status}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F4EFE6" },
  container: { padding: 18, gap: 18 },
  segmentRow: { flexDirection: "row", gap: 10 },
  segment: { flex: 1, backgroundColor: "#F8FAFC", padding: 12, borderRadius: 14, alignItems: "center" },
  segmentActive: { backgroundColor: "#0F766E" },
  segmentText: { color: "#0F766E", fontWeight: "800" },
  segmentTextActive: { color: "#FFFFFF" },
  input: { backgroundColor: "#F8FAFC", borderRadius: 16, paddingHorizontal: 14, paddingVertical: 14 },
  multiline: { minHeight: 100, textAlignVertical: "top" },
  map: { height: 220, borderRadius: 20 },
  categoryRow: { gap: 10 },
  categoryChip: { backgroundColor: "#FFFFFF", borderRadius: 999, paddingHorizontal: 14, paddingVertical: 10 },
  categoryChipActive: { backgroundColor: "#0F766E" },
  categoryText: { color: "#0F766E", fontWeight: "700" },
  categoryTextActive: { color: "#FFFFFF" },
  buttonRow: { flexDirection: "row", gap: 12 },
  primaryButton: {
    flex: 1,
    backgroundColor: "#0F766E",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center"
  },
  primaryText: { color: "#FFFFFF", fontWeight: "800" },
  secondaryButton: {
    flex: 1,
    backgroundColor: "#FFF1E8",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center"
  },
  secondaryText: { color: "#F97316", fontWeight: "800" },
  notice: { backgroundColor: "#FFF7ED", padding: 16, borderRadius: 18 },
  noticeText: { color: "#9A3412" }
});
