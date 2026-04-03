import { env } from "../config/env";

export const answerHelpQuestion = async (question: string) => {
  if (!env.openAiApiKey) {
    const normalized = question.toLowerCase();
    if (normalized.includes("claim")) {
      return "To claim an item, open the matched report, upload proof, answer the verification questions, and wait for admin approval.";
    }

    if (normalized.includes("report")) {
      return "Choose Lost or Found, add item details, upload photos, mark the location, and submit for admin review.";
    }

    return "You can report an item, search naturally, chat securely, and submit proof-based claims from your dashboard.";
  }

  const response = await fetch(`${env.openAiBaseUrl}/responses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.openAiApiKey}`
    },
    body: JSON.stringify({
      model: env.openAiModel,
      input: `Answer as a helpful Chandigarh University lost-and-found assistant. Keep it under 120 words.\nQuestion: ${question}`
    })
  });

  if (!response.ok) {
    throw new Error(`Help assistant request failed with status ${response.status}`);
  }

  const data = (await response.json()) as {
    output?: Array<{ content?: Array<{ text?: string }> }>;
  };

  return (
    data.output?.flatMap((entry) => entry.content ?? []).find((content) => content.text)?.text ??
    "Please contact the campus admin desk for help."
  );
};
