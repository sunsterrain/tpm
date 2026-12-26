import Cookies from "js-cookie";
import SupportedLocaleCatalog from "./SupportedLocaleCatalog.ts";
import { setSharedLocaleCookie } from "./LocaleCookie.ts";
import { resolveApiOrigin } from "../services/api/appUrls.ts";
import { loadLocale } from "./Localization.ts";

const supportedLocales = new Set(SupportedLocaleCatalog.map(({ locale }) => locale));
export function setLocaleCookie(locale: string) {
  Cookies.set("locale", locale, {
    expires: 365,
  });
  setSharedLocaleCookie(locale);
}

export async function saveAccountLocale(locale: string) {
  const orgToken = Cookies.get("org_token");
  const cloudToken = Cookies.get("typingmindcloud_token");
  if (!orgToken && !cloudToken) return;
  const headers: any = {
    "Content-Type": "application/json",
  };
  if (!orgToken) {
    headers.Authorization = "Bearer " + cloudToken;
  }
  const origin = orgToken ? "" : resolveApiOrigin();
  try {
    await fetch(origin + "/api/account/locale", {
      method: "POST",
      headers,
      body: JSON.stringify({
        locale,
      }),
      keepalive: true,
    });
  } catch (error) {
    console.error("Failed to save the account language", error);
  }
}

export async function changeLocale(locale: string) {
  if (typeof locale == "string" && supportedLocales.has(locale)) {
    setLocaleCookie(locale);
    await loadLocale(locale);
  }
}
