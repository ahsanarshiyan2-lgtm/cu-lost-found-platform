import { AppShell } from "../../../components/app-shell";
import { AssistantCard } from "../../../components/assistant-card";

export default function SupportPage() {
  return (
    <AppShell title="Support Bot" description="Use the AI assistant for reporting help, claims guidance, and moderation steps.">
      <AssistantCard />
    </AppShell>
  );
}
