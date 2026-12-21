import {
  SENSITIVE_BODY_KEYS,
  REDACTED_PLACEHOLDER,
  redactBodyObject,
} from "../ModelResponse.jsx";
export const redactRequestBody = (object) => {
  if (null == object) return object;
  if ("u" > typeof URLSearchParams && object instanceof URLSearchParams) {
    let uRLSearchParams = new URLSearchParams(object);
    for (let item of SENSITIVE_BODY_KEYS)
      uRLSearchParams.has(item) &&
        uRLSearchParams.set(item, REDACTED_PLACEHOLDER);
    return uRLSearchParams.toString();
  }
  if ("object" == typeof object) return redactBodyObject(object);
  if ("string" == typeof object)
    try {
      let parsed = JSON.parse(object);
      if (parsed && "object" == typeof parsed && !Array.isArray(parsed))
        return JSON.stringify(redactBodyObject(parsed));
    } catch {
      try {
        let uRLSearchParams = new URLSearchParams(object),
          isMissing = !1;
        for (let item of SENSITIVE_BODY_KEYS)
          if (uRLSearchParams.has(item)) {
            uRLSearchParams.set(item, REDACTED_PLACEHOLDER);
            isMissing = !0;
          }
        if (isMissing) return uRLSearchParams.toString();
      } catch {}
    }
  return object;
};
