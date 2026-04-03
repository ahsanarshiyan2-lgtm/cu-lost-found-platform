"use client";

import { useState } from "react";

import { askAssistant } from "../lib/api";
import { loadSession } from "../lib/session";

export function AssistantCard() {
  const [question, setQuestion] = useState("How do I claim an item safely?");
  const [answer, setAnswer] = useState("Ask the assistant about claims, reporting, verification, or campus handover steps.");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    const auth = loadSession();
    if (!auth) {
      setAnswer("❌ Please sign in first so the assistant can respond in your secure session.");
      return;
    }

    setLoading(true);
    try {
      const result = await askAssistant(auth.accessToken, question);
      setAnswer(`✅ ${result.answer}`);
    } catch (error) {
      setAnswer(`❌ ${error instanceof Error ? error.message : "The assistant is unavailable right now."}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card panel">
      <div className="eyebrow">AI Help Bot</div>
      <h2 className="section-title">Campus support assistant</h2>
      <div className="form-grid">
        <label className="field full">
          <span>Your question</span>
          <textarea className="textarea" value={question} onChange={(event) => setQuestion(event.target.value)} />
        </label>
      </div>
      <div className="actions" style={{ marginTop: 16 }}>
        <button 
          className="button" 
          type="button" 
          onClick={handleAsk}
          disabled={loading}
        >
          {loading ? "⏳ Thinking..." : "Ask Assistant"}
        </button>
      </div>
      <div className="notice" style={{ marginTop: 18 }}>
        {answer}
      </div>
    </section>
  );
}
