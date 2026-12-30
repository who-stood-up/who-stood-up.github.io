// Scoring status of a drafted record.
//   excluded: funeral remarks, shown but not scored (METHODOLOGY §2.1)
//   claim:    an action that was only announced, shown but not scored (§2.3)
export function draftStatus(item) {
  if (item.type === "W" && item.funeral === true) return "excluded";
  if (item.type === "A" && item.announced_only === true) return "claim";
  return "unverified";
}

// The model sometimes returns an item only to say it is a duplicate ("summary": "duplicate").
// Real summaries are sentences, so anything under 12 letters is a placeholder too.
export function selfDeclaredDuplicate(item) {
  const en = String(item.summary?.en || "").trim();
  return en.length < 12 || /^duplicate\b/i.test(en) || /\b(is|as) a duplicate\b|should be ignored/i.test(String(item.reason || ""));
}
