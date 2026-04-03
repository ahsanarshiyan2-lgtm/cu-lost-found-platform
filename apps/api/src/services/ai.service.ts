import { ITEM_CATEGORIES } from "@cu-lf/shared";

import { env } from "../config/env";

const tokenize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

const categoryHeuristics: Record<string, string[]> = {
  Electronics: ["phone", "earbuds", "airpods", "laptop", "charger", "tablet", "watch"],
  Wallet: ["wallet", "purse", "cash", "debit", "credit"],
  "ID Card": ["id", "identity", "card", "badge"],
  Bag: ["bag", "backpack", "luggage", "trolley"],
  Books: ["book", "notebook", "register", "notes"],
  Jewellery: ["ring", "chain", "bracelet", "earring"],
  Clothing: ["hoodie", "jacket", "shirt", "coat"],
  Keys: ["keys", "keychain", "car-key"],
  "Water Bottle": ["bottle", "flask", "sipper"],
  Documents: ["passport", "certificate", "document", "paper"]
};

const scoreCategory = (text: string) => {
  const tokens = tokenize(text);
  let bestCategory = "Other";
  let bestScore = 0;

  Object.entries(categoryHeuristics).forEach(([category, keywords]) => {
    const score = keywords.filter((keyword) => tokens.some((token) => token.includes(keyword))).length;
    if (score > bestScore) {
      bestCategory = category;
      bestScore = score;
    }
  });

  return ITEM_CATEGORIES.includes(bestCategory as (typeof ITEM_CATEGORIES)[number]) ? bestCategory : "Other";
};

const labelsFromImages = (imageUrls: string[]) =>
  imageUrls.flatMap((url) => {
    const tokens = tokenize(url.split("/").pop() ?? url);
    return tokens.slice(0, 6);
  });

export const getTextEmbedding = async (text: string) => {
  if (!env.openAiApiKey) {
    const bag = tokenize(text);
    return Array.from({ length: 64 }, (_, index) => (bag[index]?.length ?? 0) / 10);
  }

  const response = await fetch(`${env.openAiBaseUrl}/embeddings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.openAiApiKey}`
    },
    body: JSON.stringify({
      model: env.openAiEmbeddingModel,
      input: text,
      encoding_format: "float"
    })
  });

  if (!response.ok) {
    throw new Error(`Embedding request failed with status ${response.status}`);
  }

  const data = (await response.json()) as { data: Array<{ embedding: number[] }> };
  return data.data[0]?.embedding ?? [];
};

export const suggestItemMetadata = async (payload: {
  itemName?: string;
  description?: string;
  imageUrls?: string[];
}) => {
  const baseText = [payload.itemName, payload.description].filter(Boolean).join(". ");
  const imageLabels = labelsFromImages(payload.imageUrls ?? []);

  if (!env.openAiApiKey) {
    const category = scoreCategory(`${baseText} ${imageLabels.join(" ")}`);
    const tags = Array.from(new Set([...tokenize(baseText), ...imageLabels])).slice(0, 8);

    return {
      category,
      refinedDescription: payload.description ?? `${payload.itemName ?? "Item"} reported on campus.`,
      tags,
      summary: `${payload.itemName ?? "Item"} likely belongs to category ${category} and was reported for campus matching.`,
      imageLabels
    };
  }

  const input = [
    {
      role: "user",
      content: [
        {
          type: "input_text",
          text:
            "You are helping a Chandigarh University lost and found platform. Return compact JSON with keys: category, refinedDescription, tags, summary, imageLabels."
        },
        {
          type: "input_text",
          text: `Item name: ${payload.itemName ?? "Unknown"}\nDescription: ${payload.description ?? "Not provided"}`
        },
        ...(payload.imageUrls ?? []).map((imageUrl) => ({
          type: "input_image" as const,
          image_url: imageUrl,
          detail: "low" as const
        }))
      ]
    }
  ];

  const response = await fetch(`${env.openAiBaseUrl}/responses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.openAiApiKey}`
    },
    body: JSON.stringify({
      model: env.openAiModel,
      input,
      text: {
        format: {
          type: "json_schema",
          name: "lost_found_metadata",
          schema: {
            type: "object",
            additionalProperties: false,
            properties: {
              category: { type: "string" },
              refinedDescription: { type: "string" },
              tags: { type: "array", items: { type: "string" } },
              summary: { type: "string" },
              imageLabels: { type: "array", items: { type: "string" } }
            },
            required: ["category", "refinedDescription", "tags", "summary", "imageLabels"]
          }
        }
      }
    })
  });

  if (!response.ok) {
    throw new Error(`AI suggestion request failed with status ${response.status}`);
  }

  const data = (await response.json()) as {
    output?: Array<{ content?: Array<{ text?: string }> }>;
  };

  const text = data.output?.flatMap((entry) => entry.content ?? []).find((content) => content.text)?.text;
  if (!text) {
    throw new Error("AI suggestion response did not include structured text.");
  }

  return JSON.parse(text) as {
    category: string;
    refinedDescription: string;
    tags: string[];
    summary: string;
    imageLabels: string[];
  };
};
