// Scoring status of a drafted record.
//   excluded: funeral remarks, shown but not scored (METHODOLOGY §2.1)
//   claim:    an action that was only announced, shown but not scored (§2.3)
export function draftStatus(item) {
  if (item.type === "W" && item.funeral === true) return "excluded";
  if (item.type === "A" && item.announced_only === true) return "claim";
  return "unverified";
}
