import type { I18n } from "@lingui/core";
import { resolveLocaleAlias } from "../../i18n/Localization.ts";
import {
  CLOUD_STORAGE_1GB_PRODUCT_IDS,
  CLOUD_STORAGE_5GB_PRODUCT_IDS,
} from "../../shared/constants/ApplicationConstants.ts";
import { i18n as CoreI18n } from "@lingui/core";
import { getTrackingApiOrigin } from "../../services/browser/RuntimeEnvironment.ts";
import { v4 as uuidv4 } from "uuid";
import { IS_SELF_HOSTED_BUILD } from "../../services/storage/ChatStorage.ts";
import { roundToBillions, REFERRAL_BONUS_CAP_TOKENS } from "./UsageLimitUtilities.ts";

const DATE_PERIODS: Record<string, any> = {
  day: {
    id: "jhzPKy" /* / {count} days */,
  },
  week: {
    id: "Ve0d9u" /* / {count} weeks */,
  },
  month: {
    id: "vmg-Vl" /* / {count} months */,
  },
  year: {
    id: "9gtzQe" /* / {count} years */,
  },
};

export const billingIntervalLabels: Record<string, any> = {
  day: {
    id: "JkyZo0" /* every {count} days */,
  },
  week: {
    id: "TRkqBr" /* every {count} weeks */,
  },
  month: {
    id: "dx9mue" /* every {count} months */,
  },
  year: {
    id: "3UgkCz" /* every {count} years */,
  },
};

const statusLabels: Record<string, any> = {
  active: {
    id: "F6pfE9" /* Active */,
  },
  trialing: {
    id: "nDGpcY" /* Trialing */,
  },
  past_due: {
    id: "BFjW8X" /* Past due */,
  },
  canceled: {
    id: "GGWsTU" /* Canceled */,
  },
  cancelled: {
    id: "GGWsTU" /* Canceled */,
  },
  unpaid: {
    id: "7yiFvZ" /* Unpaid */,
  },
  incomplete: {
    id: "mtGDyy" /* Incomplete */,
  },
  incomplete_expired: {
    id: "M1RnFv" /* Expired */,
  },
  paused: {
    id: "URAE3q" /* Paused */,
  },
};

export const planIntervalLabels: Record<string, any> = {
  month: {
    id: "4yIVFc" /* {storageGB} GB Monthly */,
  },
  year: {
    id: "gak-iS" /* {storageGB} GB Yearly */,
  },
};

export const planIntervalPerLabels: Record<string, any> = {
  month: {
    id: "cWiydO" /* {price}/month */,
  },
  year: {
    id: "6qfyUG" /* {price}/year */,
  },
};

function getOrCreateClientID() {
  try {
    const storedValue = window.localStorage.getItem(CLIENT_ID_STORAGE_KEY);
    if (
      storedValue &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(storedValue)
    )
      return storedValue;
    const newID = uuidv4();
    window.localStorage.setItem(CLIENT_ID_STORAGE_KEY, newID);
    return newID;
  } catch {
    return null;
  }
}

export function formatIntervalSuffix({
  i18n,
  interval,
  count = 1,
}: {
  i18n: I18n;
  interval: any;
  count?: number;
}) {
  if (!interval) return "";
  const option = DATE_PERIODS[interval];
  if (option) {
    return ` ${i18n._(option, {
      count,
    })}`;
  }
  if (count === 1) {
    return ` / ${interval}`;
  }
  return ` / ${count} ${interval}s`;
}

export function translateSubscriptionStatus({ i18n, status }: { i18n: I18n; status: any }) {
  const statusLabel = statusLabels[status];
  return statusLabel ? i18n._(statusLabel) : status;
}

export function resolveI18nLocale(i18n: I18n) {
  return resolveLocaleAlias(i18n.locale);
}

export const defaultCloudFilesSection = "chat";
export const cloudPlanIsBilledThroughStripeMessage = {
  id: "WR9573" /* Your Cloud plan is billed through Stripe. Cancel it in Settings > Cloud Sync & Backup firs... */,
};

export const stripeCloudPlanEndsAtEndMessage = {
  id: "b5sUkO" /* Your Stripe Cloud plan ends at the end of its billing period. You can buy storage here aft... */,
};

export function formatPaddleAmount(total: number, currencyCode: boolean) {
  const fixed = (Number(total) / 100).toFixed(2);
  return `${currencyCode || "USD"} ${fixed}`;
}

export function formatStripeAmount(subscriptionItemAmount: number, subscriptionItemCurrency: any) {
  const fixed = (Number(subscriptionItemAmount) / 100).toFixed(2);
  return `${(subscriptionItemCurrency || "USD").toUpperCase()} ${fixed}`;
}

export function getCloudStoragePlanName(subscriptionItemProduct: string) {
  if (CLOUD_STORAGE_1GB_PRODUCT_IDS.includes(subscriptionItemProduct)) {
    return CoreI18n._({
      id: "8Y3p3U" /* Add-on: TypingMind Cloud (1 GB) */,
    });
  }
  if (CLOUD_STORAGE_5GB_PRODUCT_IDS.includes(subscriptionItemProduct)) {
    return CoreI18n._({
      id: "cZ63sX" /* Add-on: TypingMind Cloud (5 GB) */,
    });
  }
  return CoreI18n._({
    id: "Ef7StM" /* Unknown */,
  });
}

export function getSubscriptionItemProduct(dataEntry: any) {
  return dataEntry?.price?.product || dataEntry?.plan?.product || null;
}

export function getSubscriptionItemAmount(dataEntry: any) {
  return Number(dataEntry?.price?.unit_amount ?? dataEntry?.plan?.amount ?? 0);
}

export function getSubscriptionItemCurrency(dataEntry: any) {
  return dataEntry?.price?.currency || dataEntry?.plan?.currency || null;
}

export const syncOptionSections = [
  {
    id: "chats",
    label: {
      id: "8Q-lLG" /* Chats */,
    },
  },
  {
    id: "prompts",
    label: {
      id: "Qmr3jO" /* Prompts */,
    },
  },
  {
    id: "characters",
    label: {
      id: "uHkL3b" /* AI Agents */,
    },
  },
  {
    id: "plugins",
    label: {
      id: "ohUJJM" /* Plugins */,
    },
  },
  {
    id: "profile",
    label: {
      id: "vrQQgz" /* Profiles */,
    },
  },
  {
    id: "preferences",
    label: {
      id: "Q6hhn8" /* Preferences */,
    },
  },
  {
    id: "modelSettings",
    label: {
      id: "VdtyvK" /* Model Settings */,
    },
  },
  {
    id: "keyboardShortcuts",
    label: {
      id: "h7MgpO" /* Keyboard Shortcuts */,
    },
  },
  {
    id: "customModels",
    label: {
      id: "4OzRwX" /* Custom Models */,
    },
  },
  {
    id: "pluginSettings",
    label: {
      id: "eKHY3W" /* Plugin Settings */,
    },
  },
  {
    id: "attachments",
    label: {
      id: "8xZzPt" /* Attachments (Images, Files, etc.) */,
    },
    fullWidth: true,
  },
  {
    id: "apiKeys",
    label: {
      id: "5ghbeJ" /* API Keys & License Key */,
    },
  },
];

function isBrowser() {
  return typeof window !== "undefined";
}

function getAnalyticsMode() {
  return (isBrowser() ? window.vam : "production") || "production";
}

function isProductionMode() {
  return getAnalyticsMode() === "production";
}

export const TRACKING_EVENT_CODES: Record<string, any> = {
  "show-landing-page": "a0",
  "show-pricing-page": "a1",
  "license-purchased": "a2",
  "user-type": "a3",
  "send-message": "a4",
  "queue-message": "a5",
  "pinned-input-actions": "a6",
  "action-buttons": "a7",
  "landing-get-lifetime-license-clicked": "a8",
  "landing-try-for-free-clicked": "a9",
  "referral-link-copied": "b0",
  "referral-link-shared": "b1",
  "referral-modal-shown": "b2",
  "referral-modal-dismissed": "b3",
  scroll_past_hero: "b4",
  start_try_now: "b5",
  tip_install_mobile_app_shown: "b6",
  tip_install_mobile_app_dismissed: "b7",
  "zoom-picture": "b8",
  "close-review-widget": "b9",
  "snooze-review-widget": "c0",
  "good-experience-feedback": "c1",
  "bad-experience-feedback": "c2",
  "enter-email": "c3",
  "try-free-clicked": "c4",
  "start-purchase": "c5",
  "view-more-plans-clicked": "c6",
  "token-usage": "c7",
  "inline-agent-message-sent": "c8",
  "sidebar-buttons": "c9",
  "marketing-arrival": "d0",
};

export const TRACKING_FIELD_CODES = {
  data: "d",
  client: "t",
  origin: "o",
  path: "h",
  referrer: "f",
};

const renameKeysDeep = (source: any, keyMap: any) => {
  if (source == null || typeof source != "object") return source;
  if (Array.isArray(source)) return source.map((item): any => renameKeysDeep(item, keyMap));
  const result: Record<string, any> = {};
  for (const [key, entryValue] of Object.entries(source))
    result[keyMap[key] || key] = renameKeysDeep(entryValue, keyMap);
  return result;
};

const encodeTrackingEvent = (trackingEvent: any) => {
  if (!trackingEvent || typeof trackingEvent != "object") return null;
  const trackingEventCode = TRACKING_EVENT_CODES[trackingEvent.eventName];
  if (!trackingEventCode) {
    trackingEvent.eventName;
    return null;
  }
  return {
    n: trackingEventCode,
    p: renameKeysDeep(trackingEvent.props, TRACKING_FIELD_CODES),
  };
};

const CLIENT_ID_STORAGE_KEY = "tm_tracking_client_id";
const getUrl = () => `${getTrackingApiOrigin()}/api/track/event`;
let pendingEvents: any[] = [];
let timer: any = null;
function sendAnalyticsBeacon(body: string) {
  try {
    if (navigator.sendBeacon(getUrl(), body)) return;
  } catch {}
  fetch(getUrl(), {
    method: "POST",
    body,
    keepalive: true,
  }).catch(() => {});
}

export const handlePagehide = () => {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  if (pendingEvents.length === 0) return;
  const events = pendingEvents;
  pendingEvents = [];
  const clientID = getOrCreateClientID();
  if (!clientID) return;
  const payload = {
    c: clientID,
    e: (events || []).map(encodeTrackingEvent).filter(Boolean),
  };
  if (payload.e.length !== 0) {
    sendAnalyticsBeacon(JSON.stringify(payload));
  }
};

function omitKey(
  omittedKey: string,
  { [omittedKey]: omittedValue, ...rest }: { omittedKey: any; [name: string]: any },
) {
  return rest;
}

function getTrackData(
  properties: ArrayLike<unknown> | Record<string, unknown>,
  sendOptions: { strip: boolean },
) {
  if (!properties) return;
  let cleaned = properties;
  const invalidKeys = [];
  for (const [key, propertyValue] of Object.entries(properties)) {
    if (typeof propertyValue == "object" && propertyValue !== null) {
      if (sendOptions.strip) {
        cleaned = omitKey(key, cleaned as any);
      } else {
        invalidKeys.push(key);
      }
    }
  }
  if (invalidKeys.length > 0 && !sendOptions.strip)
    throw Error(
      `The following properties are not valid: ${invalidKeys.join(", ")}. Only strings, numbers, booleans, and null are allowed.`,
    );
  return cleaned;
}

function trackVercelAnalyticsEvent(
  name: string,
  trackedEvent: ArrayLike<unknown> | Record<string, unknown> | undefined,
) {
  if (!isBrowser()) {
    const serverTrackMessage =
      "[Vercel Web Analytics] Please import `track` from `@vercel/analytics/server` when using this function in a server environment";
    if (isProductionMode()) console.warn(serverTrackMessage);
    else throw Error(serverTrackMessage);
    return;
  }
  if (!trackedEvent) {
    window.va?.("event", {
      name,
      options: undefined,
    });
    return;
  }
  try {
    const trackData = getTrackData(trackedEvent, {
      strip: isProductionMode(),
    });
    window.va?.("event", {
      name,
      data: trackData,
      options: undefined,
    });
  } catch (error) {
    if (error instanceof Error && getAnalyticsMode() === "development") {
      console.error(error);
    }
  }
}

export const trackVercelEvent = (
  eventName: string,
  captureAttributionFromUrlResult?: ArrayLike<unknown> | Record<string, unknown>,
) => {
  if (!IS_SELF_HOSTED_BUILD) {
    trackVercelAnalyticsEvent(eventName, captureAttributionFromUrlResult);
    pendingEvents.push({
      eventName,
      props: {
        data: captureAttributionFromUrlResult || {},
        client: {
          origin: window.location.hostname,
          path: window.location.pathname,
          referrer: document.referrer,
        },
      },
    });
    if (pendingEvents.length >= 20) {
      handlePagehide();
    } else if (!timer) {
      timer = setTimeout(handlePagehide, 500);
    }
  }
};

export const referralBonusHardCapGB = roundToBillions(REFERRAL_BONUS_CAP_TOKENS);
