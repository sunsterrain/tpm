const HTTP_PROTOCOLS = ["http:", "https:"];
export function IsHttpUrl(value: unknown): value is string {
  if (typeof value != "string") return false;
  try {
    return HTTP_PROTOCOLS.includes(new URL(value).protocol);
  } catch {
    return false;
  }
}
