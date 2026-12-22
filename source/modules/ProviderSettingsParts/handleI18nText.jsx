import {
  apiSettingTextMessages,
  API_KEY_USED_FOR_PATTERN,
  API_ENDPOINT_USED_FOR_PATTERN,
  ROUTE_THROUGH_TYPINGMIND_PATTERN,
} from "../ProviderSettings.jsx";
function translateApiSettingText({ i18n, text }) {
  if (typeof text != "string") return text;
  let value = apiSettingTextMessages.get(text);
  if (value) return i18n._(value);
  let match = text.match(API_KEY_USED_FOR_PATTERN);
  if (match) {
    let [, value2] = match;
    return i18n._({
      id: "py22SY",
      values: {
        service: value2,
      },
    });
  }
  let match2 = text.match(API_ENDPOINT_USED_FOR_PATTERN);
  if (match2) {
    let [, value2] = match2;
    return i18n._({
      id: "5GTzet",
      values: {
        service: value2,
      },
    });
  }
  let match3 = text.match(ROUTE_THROUGH_TYPINGMIND_PATTERN);
  if (match3) {
    let [, value2] = match3;
    return i18n._({
      id: "D7tACg",
      values: {
        providerName: value2,
      },
    });
  }
  return text;
}
export { translateApiSettingText };
