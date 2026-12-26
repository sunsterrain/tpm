const HTTP_PROTOCOLS = ["http:", "https:"];
export function IsHttpUrl(props) {
  if (typeof props != "string") return false;
  try {
    return HTTP_PROTOCOLS.includes(new URL(props).protocol);
  } catch {
    return false;
  }
}
