export function splitRouteSegments(text: string) {
  return text.split("?")[0].split("#")[0].split("/").filter(Boolean);
}
