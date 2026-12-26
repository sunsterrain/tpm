import type { I18n } from "@lingui/core";
import {
  apiSettingTextMessages,
  API_KEY_USED_FOR_PATTERN,
  API_ENDPOINT_USED_FOR_PATTERN,
  ROUTE_THROUGH_TYPINGMIND_PATTERN,
} from "./providerSettingsConstants.ts";

export function translateApiSettingText({ i18n, text }: { i18n: I18n; text: string }) {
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
  const endpointMatch = text.match(API_ENDPOINT_USED_FOR_PATTERN);
  if (endpointMatch) {
    const [, service] = endpointMatch;
    return i18n._({
      id: "5GTzet" /* API endpoint used for {service} requests. */,
      values: {
        service,
      },
    });
  }
  const routeMatch = text.match(ROUTE_THROUGH_TYPINGMIND_PATTERN);
  if (routeMatch) {
    const [, providerName] = routeMatch;
    return i18n._({
      id: "D7tACg" /* Route {providerName} requests through TypingMind. Turn this off if your custom endpoint al... */,
      values: {
        providerName,
      },
    });
  }
  return text;
}
