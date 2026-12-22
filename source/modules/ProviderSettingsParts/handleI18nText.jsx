import {
  apiSettingTextMessages,
  API_KEY_USED_FOR_PATTERN,
  API_ENDPOINT_USED_FOR_PATTERN,
  ROUTE_THROUGH_TYPINGMIND_PATTERN,
} from "../ProviderSettings.jsx";
function translateApiSettingText({ i18n, text }) {
  if (typeof text != "string") return text;
  const apiSettingTextMessage = apiSettingTextMessages.get(text);
  if (apiSettingTextMessage) return i18n._(apiSettingTextMessage);
  const match = text.match(API_KEY_USED_FOR_PATTERN);
  if (match) {
    const [, service] = match;
    return i18n._({
      id: "py22SY" /* API key used for {service} requests. */,
      values: {
        service,
      },
    });
  }
  const match2 = text.match(API_ENDPOINT_USED_FOR_PATTERN);
  if (match2) {
    const [, service] = match2;
    return i18n._({
      id: "5GTzet" /* API endpoint used for {service} requests. */,
      values: {
        service,
      },
    });
  }
  const match3 = text.match(ROUTE_THROUGH_TYPINGMIND_PATTERN);
  if (match3) {
    const [, providerName] = match3;
    return i18n._({
      id: "D7tACg" /* Route {providerName} requests through TypingMind. Turn this off if your custom endpoint al... */,
      values: {
        providerName,
      },
    });
  }
  return text;
}
export { translateApiSettingText };
