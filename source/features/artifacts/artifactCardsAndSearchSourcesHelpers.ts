export function getHostname(url: string) {
  if (typeof url != "string" || !url.trim()) return "";
  try {
    return new URL(url).hostname || "";
  } catch (error) {
    const match = url.trim().match(/^https?:\/\/([^/]+)/i);
    return match?.[1] || "";
  }
}
