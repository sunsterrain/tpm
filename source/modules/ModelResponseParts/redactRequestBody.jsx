import {
  SENSITIVE_BODY_KEYS,
  REDACTED_PLACEHOLDER,
  redactBodyObject,
} from "../ModelResponse.jsx";
export const redactRequestBody = (body) => {
  if (body == null) return body;
  if (
    typeof URLSearchParams !== "undefined" &&
    body instanceof URLSearchParams
  ) {
    const uRLSearchParams = new URLSearchParams(body);
    for (const item of SENSITIVE_BODY_KEYS) {
      if (uRLSearchParams.has(item)) {
        uRLSearchParams.set(item, REDACTED_PLACEHOLDER);
      }
    }
    return uRLSearchParams.toString();
  }
  if (typeof body == "object") return redactBodyObject(body);
  if (typeof body == "string") {
    try {
      const parsed = JSON.parse(body);
      if (parsed && typeof parsed == "object" && !Array.isArray(parsed))
        return JSON.stringify(redactBodyObject(parsed));
    } catch {
      try {
        const uRLSearchParams = new URLSearchParams(body);
        let flag = false;
        for (const item of SENSITIVE_BODY_KEYS) {
          if (uRLSearchParams.has(item)) {
            uRLSearchParams.set(item, REDACTED_PLACEHOLDER);
            flag = true;
          }
        }
        if (flag) return uRLSearchParams.toString();
      } catch {}
    }
  }
  return body;
};
