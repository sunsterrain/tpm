import {
  SENSITIVE_BODY_KEYS,
  REDACTED_PLACEHOLDER,
  redactBodyObject,
} from "../ModelResponse.jsx";
export const redactRequestBody = (o) => {
  if (null == o) return o;
  if ("u" > typeof URLSearchParams && o instanceof URLSearchParams) {
    let uRLSearchParams = new URLSearchParams(o);
    for (let o of SENSITIVE_BODY_KEYS)
      uRLSearchParams.has(o) && uRLSearchParams.set(o, REDACTED_PLACEHOLDER);
    return uRLSearchParams.toString();
  }
  if ("object" == typeof o) return redactBodyObject(o);
  if ("string" == typeof o)
    try {
      let s = JSON.parse(o);
      if (s && "object" == typeof s && !Array.isArray(s))
        return JSON.stringify(redactBodyObject(s));
    } catch {
      try {
        let uRLSearchParams = new URLSearchParams(o),
          l = !1;
        for (let o of SENSITIVE_BODY_KEYS)
          if (uRLSearchParams.has(o)) {
            uRLSearchParams.set(o, REDACTED_PLACEHOLDER);
            l = !0;
          }
        if (l) return uRLSearchParams.toString();
      } catch {}
    }
  return o;
};
