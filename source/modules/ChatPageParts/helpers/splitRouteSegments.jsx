export function splitRouteSegments(text) {
  return text.split("?")[0].split("#")[0].split("/").filter(Boolean);
}
