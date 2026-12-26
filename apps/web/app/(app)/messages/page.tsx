"use client";

import { useEffect, useState } from "react";
import { mockMessages, type ConversationPreview } from "@cu-lf/shared";
import { getConversations } from "../../../lib/api";
import { loadSession } from "../../../lib/session";
import { AppShell } from "../../../components/app-shell";

export default function MessagesPage() {
  const [conversations, setConversations] = useState<ConversationPreview[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedConvo, setSelectedConvo] = useState<any>(null);

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const session = loadSession();
        if (!session?.accessToken) {
          setLoading(false);
          return;
        }

        const data = await getConversations(session.accessToken).catch(() => []);
        setConversations(data);
        if (data.length > 0) {
          setSelectedConvo(data[0]);
        }
      } catch (err) {
        console.error("Failed to fetch conversations:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchConversations();
  }, []);

  const currentConvo = selectedConvo || { title: "No conversations yet", messages: mockMessages };
  const messages = currentConvo.messages || mockMessages;

  return (
    <AppShell title="Secure Messages" description="Coordinate returns without exposing personal emails or phone numbers.">
      <div style={{ display: "grid", gridTemplateColumns: "250px 1fr", gap: "1rem", maxHeight: "600px" }}>
        {/* Conversations List */}
        <div style={{ borderRight: "1px solid #ddd", paddingRight: "1rem", overflowY: "auto" }}>
          {loading ? (
            <div style={{ color: "#999" }}>⏳ Loading...</div>
          ) : conversations.length === 0 ? (
            <div style={{ color: "#999" }}>No conversations</div>
          ) : (
            conversations.map((convo: any) => (
              <button
                key={convo.id}
                onClick={() => setSelectedConvo(convo)}
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  marginBottom: "0.5rem",
                  border: selectedConvo?.id === convo.id ? "2px solid #007bff" : "1px solid #ddd",
                  borderRadius: "4px",
                  background: "white",
                  cursor: "pointer",
                  textAlign: "left"
                }}
              >
                <strong>{convo.title}</strong>
              </button>
            ))
          )}
        </div>

        {/* Messages */}
        <section className="card panel">
          <div className="eyebrow">Conversation</div>
          <h2 className="section-title">{currentConvo.title}</h2>
          <div className="grid" style={{ gap: 14, marginTop: 18, maxHeight: "400px", overflowY: "auto" }}>
            {messages.map((message: any, index: number) => (
              <div key={message.id} className={`chat-bubble ${index % 2 === 0 ? "self" : ""}`}>
                <strong>{message.senderName}</strong>
                <div style={{ marginTop: 6 }}>{message.body}</div>
              </div>
            ))}
          </div>
          <div className="notice" style={{ marginTop: 18 }}>
            Personal contact information is automatically masked. Users can escalate any conversation to admin.
          </div>
        </section>
      </div>
    </AppShell>
  );
}
