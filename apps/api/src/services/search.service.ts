const tokenize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

export const searchScore = (query: string, report: any) => {
  const queryTokens = tokenize(query);
  const content = tokenize(
    `${report.itemName} ${report.category} ${report.description} ${report.location.address} ${report.aiTags.join(" ")}`
  );
  const overlap = queryTokens.filter((token) => content.includes(token)).length;
  const score = overlap / Math.max(queryTokens.length, 1);
  const reasons = queryTokens
    .filter((token) => content.includes(token))
    .map((token) => `Matched keyword "${token}"`);

  return {
    relevance: score,
    reasons
  };
};
