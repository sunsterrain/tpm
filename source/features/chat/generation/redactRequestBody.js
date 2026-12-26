import {
  SENSITIVE_BODY_KEYS,
  REDACTED_PLACEHOLDER,
  redactBodyObject,
} from "./modelResponseHelpers.js";

export const redactRequestBody = (body) => {
  if (body == null) return body;
  if (
    typeof URLSearchParams !== "undefined" &&
    body instanceof URLSearchParams
  ) {
    const urlSearchParams = new URLSearchParams(body);
    for (const item of SENSITIVE_BODY_KEYS) {
      if (urlSearchParams.has(item)) {
        urlSearchParams.set(item, REDACTED_PLACEHOLDER);
      }
    }
    return urlSearchParams.toString();
  }
  if (typeof body == "object") return redactBodyObject(body);
  if (typeof body == "string") {
    try {
      const parsed = JSON.parse(body);
      if (parsed && typeof parsed == "object" && !Array.isArray(parsed))
        return JSON.stringify(redactBodyObject(parsed));
    } catch {
      try {
        const urlSearchParams = new URLSearchParams(body);
        let hasRedacted = false;
        for (const item of SENSITIVE_BODY_KEYS) {
          if (urlSearchParams.has(item)) {
            urlSearchParams.set(item, REDACTED_PLACEHOLDER);
            hasRedacted = true;
          }
        }
        if (hasRedacted) return urlSearchParams.toString();
      } catch {}
    }
  }
  return body;
};
