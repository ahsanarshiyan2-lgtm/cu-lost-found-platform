"use client";

import { useMemo, useState } from "react";

import { CAMPUS_LOCATIONS, ITEM_CATEGORIES } from "@cu-lf/shared";

import { getAiSuggestions, submitReport } from "../lib/api";
import { loadSession } from "../lib/session";

export function ReportForm() {
  const [form, setForm] = useState({
    type: "lost",
    itemName: "",
    category: "Electronics",
    description: "",
    brand: "",
    color: "",
    date: new Date().toISOString().slice(0, 16),
    location: CAMPUS_LOCATIONS[0].label,
    imageUrls: ""
  });
  const [status, setStatus] = useState("AI assistance can suggest cleaner categories and descriptions before submission.");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const location = useMemo(
    () => CAMPUS_LOCATIONS.find((entry) => entry.label === form.location) ?? CAMPUS_LOCATIONS[0],
    [form.location]
  );

  const askAi = async () => {
    const auth = loadSession();
    if (!auth) {
      setStatus("❌ Sign in first so the assistant can use your secure session.");
      return;
    }

    setLoading(true);
    try {
      const data = await getAiSuggestions(auth.accessToken, {
        itemName: form.itemName,
        description: form.description,
        imageUrls: form.imageUrls.split("\n").filter(Boolean)
      });

      setForm((state) => ({
        ...state,
        category: data.category || state.category,
        description: data.refinedDescription || state.description
      }));
      setStatus(`✅ AI summary: ${data.summary}`);
    } catch (error) {
      setStatus(`❌ ${error instanceof Error ? error.message : "Could not fetch AI suggestions."}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    const auth = loadSession();
    if (!auth) {
      setStatus("❌ Please sign in from the auth page before submitting a report.");
      return;
    }

    if (!form.itemName.trim()) {
      setStatus("❌ Please enter an item name.");
      return;
    }

    setSubmitting(true);
    try {
      await submitReport(auth.accessToken, {
        type: form.type as "lost" | "found",
        itemName: form.itemName,
        category: form.category,
        description: form.description,
        brand: form.brand,
        color: form.color,
        date: new Date(form.date).toISOString(),
        location: {
          latitude: location.latitude,
          longitude: location.longitude,
          address: location.label
        },
        imageUrls: form.imageUrls.split("\n").filter(Boolean)
      });
      setStatus("✅ Report submitted successfully! It will enter moderation and smart matching.");
      // Reset form
      setForm({
        type: "lost",
        itemName: "",
        category: "Electronics",
        description: "",
        brand: "",
        color: "",
        date: new Date().toISOString().slice(0, 16),
        location: CAMPUS_LOCATIONS[0].label,
        imageUrls: ""
      });
    } catch (error) {
      setStatus(`❌ ${error instanceof Error ? error.message : "Report submission failed."}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card panel">
      <div className="eyebrow">Report Item</div>
      <h2 className="section-title">Lost or found report with AI assistance</h2>
      <div className="form-grid">
        <label className="field">
          <span>Report Type</span>
          <select className="select" value={form.type} onChange={(event) => setForm((state) => ({ ...state, type: event.target.value }))}>
            <option value="lost">Lost</option>
            <option value="found">Found</option>
          </select>
        </label>
        <label className="field">
          <span>Category</span>
          <select
            className="select"
            value={form.category}
            onChange={(event) => setForm((state) => ({ ...state, category: event.target.value }))}
          >
            {ITEM_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
        <label className="field full">
          <span>Item Name</span>
          <input className="input" value={form.itemName} onChange={(event) => setForm((state) => ({ ...state, itemName: event.target.value }))} />
        </label>
        <label className="field">
          <span>Brand</span>
          <input className="input" value={form.brand} onChange={(event) => setForm((state) => ({ ...state, brand: event.target.value }))} />
        </label>
        <label className="field">
          <span>Color</span>
          <input className="input" value={form.color} onChange={(event) => setForm((state) => ({ ...state, color: event.target.value }))} />
        </label>
        <label className="field">
          <span>Date & Time</span>
          <input
            className="input"
            type="datetime-local"
            value={form.date}
            onChange={(event) => setForm((state) => ({ ...state, date: event.target.value }))}
          />
        </label>
        <label className="field">
          <span>Campus Location</span>
          <select
            className="select"
            value={form.location}
            onChange={(event) => setForm((state) => ({ ...state, location: event.target.value }))}
          >
            {CAMPUS_LOCATIONS.map((entry) => (
              <option key={entry.label} value={entry.label}>
                {entry.label}
              </option>
            ))}
          </select>
        </label>
        <label className="field full">
          <span>Description</span>
          <textarea
            className="textarea"
            value={form.description}
            onChange={(event) => setForm((state) => ({ ...state, description: event.target.value }))}
          />
        </label>
        <label className="field full">
          <span>Image URLs (one per line)</span>
          <textarea
            className="textarea"
            value={form.imageUrls}
            onChange={(event) => setForm((state) => ({ ...state, imageUrls: event.target.value }))}
          />
        </label>
      </div>
      <div className="actions" style={{ marginTop: 18 }}>
        <button 
          className="button-secondary" 
          type="button" 
          onClick={askAi}
          disabled={loading || submitting}
        >
          {loading ? "⏳ Analyzing..." : "Suggest with AI"}
        </button>
        <button 
          className="button" 
          type="button" 
          onClick={handleSubmit}
          disabled={loading || submitting}
        >
          {submitting ? "⏳ Submitting..." : "Submit Report"}
        </button>
      </div>
      <div className="notice" style={{ marginTop: 18 }}>
        {status}
      </div>
    </section>
  );
}
