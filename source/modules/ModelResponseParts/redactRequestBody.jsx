import {
  SENSITIVE_BODY_KEYS,
  REDACTED_PLACEHOLDER,
  redactBodyObject,
} from "../ModelResponse.jsx";
export const redactRequestBody = (object) => {
  if (object == null) return object;
  if ("u" > typeof URLSearchParams && object instanceof URLSearchParams) {
    let uRLSearchParams = new URLSearchParams(object);
    for (let item of SENSITIVE_BODY_KEYS)
      uRLSearchParams.has(item) &&
        uRLSearchParams.set(item, REDACTED_PLACEHOLDER);
    return uRLSearchParams.toString();
  }
  if (typeof object == "object") return redactBodyObject(object);
  if (typeof object == "string")
    try {
      let parsed = JSON.parse(object);
      if (parsed && typeof parsed == "object" && !Array.isArray(parsed))
        return JSON.stringify(redactBodyObject(parsed));
    } catch {
      try {
        let uRLSearchParams = new URLSearchParams(object),
          flag = false;
        for (let item of SENSITIVE_BODY_KEYS)
          if (uRLSearchParams.has(item)) {
            uRLSearchParams.set(item, REDACTED_PLACEHOLDER);
            flag = true;
          }
        if (flag) return uRLSearchParams.toString();
      } catch {}
    }
  return object;
};
