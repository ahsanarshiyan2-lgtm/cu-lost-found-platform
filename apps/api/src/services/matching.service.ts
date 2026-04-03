import { MatchModel } from "../models/Match";
import { NotificationModel } from "../models/Notification";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

const tokenize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

const cosineLite = (a: number[], b: number[]) => {
  if (!a.length || !b.length) {
    return 0;
  }

  const length = Math.min(a.length, b.length);
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (let index = 0; index < length; index += 1) {
    dot += a[index] * b[index];
    normA += a[index] * a[index];
    normB += b[index] * b[index];
  }

  if (!normA || !normB) {
    return 0;
  }

  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
};

const textOverlap = (left: string, right: string) => {
  const leftTokens = new Set(tokenize(left));
  const rightTokens = new Set(tokenize(right));
  const intersection = [...leftTokens].filter((token) => rightTokens.has(token)).length;
  const union = new Set([...leftTokens, ...rightTokens]).size || 1;
  return intersection / union;
};

const distanceKm = (a: { latitude: number; longitude: number }, b: { latitude: number; longitude: number }) => {
  const toRadians = (value: number) => (value * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const dLat = toRadians(b.latitude - a.latitude);
  const dLon = toRadians(b.longitude - a.longitude);
  const lat1 = toRadians(a.latitude);
  const lat2 = toRadians(b.latitude);
  const haversine =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);

  return 2 * earthRadiusKm * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
};

export const buildMatchScore = (lostReport: any, foundReport: any) => {
  const text = textOverlap(
    `${lostReport.itemName} ${lostReport.description} ${lostReport.category} ${lostReport.aiTags.join(" ")}`,
    `${foundReport.itemName} ${foundReport.description} ${foundReport.category} ${foundReport.aiTags.join(" ")}`
  );
  const image = clamp(
    (lostReport.images?.flatMap((image: any) => image.aiLabels ?? []).filter((label: string) =>
      foundReport.images?.flatMap((image: any) => image.aiLabels ?? []).includes(label)
    ).length ?? 0) / 5 +
      cosineLite(lostReport.embedding ?? [], foundReport.embedding ?? [])
  );
  const location = clamp(1 - distanceKm(lostReport.location, foundReport.location) / 3);
  const timeDifference = Math.abs(new Date(lostReport.date).getTime() - new Date(foundReport.date).getTime());
  const time = clamp(1 - timeDifference / (1000 * 60 * 60 * 24 * 7));
  const score = clamp(text * 0.4 + image * 0.25 + location * 0.2 + time * 0.15);

  return {
    score,
    scoreBreakdown: { text, image, location, time },
    explanation: `Matched on description, visual traits, campus proximity, and report timing with overall confidence ${(score * 100).toFixed(0)}%.`
  };
};

export const saveMatchIfStrong = async (lostReport: any, foundReport: any) => {
  const computed = buildMatchScore(lostReport, foundReport);
  if (computed.score < 0.7) {
    return null;
  }

  const existing = await MatchModel.findOne({
    lostReport: lostReport._id,
    foundReport: foundReport._id
  });

  if (existing) {
    return existing;
  }

  const match = await MatchModel.create({
    lostReport: lostReport._id,
    foundReport: foundReport._id,
    ...computed
  });

  await NotificationModel.insertMany([
    {
      user: lostReport.owner,
      type: "match_found",
      title: "Potential match found",
      body: `A matching found-item report was detected for ${lostReport.itemName}.`,
      report: lostReport._id
    },
    {
      user: foundReport.owner,
      type: "match_found",
      title: "Potential owner detected",
      body: `A lost-item report may match the item you found: ${foundReport.itemName}.`,
      report: foundReport._id
    }
  ]);

  return match;
};
