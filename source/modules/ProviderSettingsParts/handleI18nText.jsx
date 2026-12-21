import {
  apiSettingTextMessages,
  API_KEY_USED_FOR_PATTERN,
  API_ENDPOINT_USED_FOR_PATTERN,
  ROUTE_THROUGH_TYPINGMIND_PATTERN,
} from "../ProviderSettings.jsx";
export function handleI18nText({ i18n, text }) {
  if ("string" != typeof text) return text;
  let n = apiSettingTextMessages.get(text);
  if (n) return i18n._(n);
  let r = text.match(API_KEY_USED_FOR_PATTERN);
  if (r) {
    let [, t] = r;
    return i18n._({
      id: "py22SY",
      values: {
        service: t,
      },
    });
  }
  let i = text.match(API_ENDPOINT_USED_FOR_PATTERN);
  if (i) {
    let [, t] = i;
    return i18n._({
      id: "5GTzet",
      values: {
        service: t,
      },
    });
  }
  let l = text.match(ROUTE_THROUGH_TYPINGMIND_PATTERN);
  if (l) {
    let [, t] = l;
    return i18n._({
      id: "D7tACg",
      values: {
        providerName: t,
      },
    });
  }
  return text;
}
