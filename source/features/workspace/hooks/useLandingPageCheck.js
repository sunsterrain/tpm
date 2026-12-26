import { useEffect } from "react";
import { getOrAssignAbVariant } from "../../marketing/getOrAssignAbVariant.js";
import { AB_LANDING_CTA_KEY } from "../../marketing/experimentKeys.js";
import { trackVercelEvent } from "../../account/accountHelpers.js";
import { isOwnAppUrl } from "../../../services/browser/RuntimeEnvironment.js";
import {
  resolveStoredLocale,
  detectBrowserLocale,
  syncSiteLocaleCookie,
} from "../../../i18n/LocaleCookie.js";
import { i18n } from "@lingui/core";
import { loadLocale } from "../../../i18n/Localization.js";

/** Decides whether a visitor without a license sees the app or the landing page. */
export function useLandingPageCheck({
  hostConfig,
  setIsSkillUploaderOpen,
  licenseVerified,
  setIsLicenseKeyDialogOpen,
  setIsLandingPageOpen,
}) {
  useEffect(() => {
    if (hostConfig.managed || hostConfig.hosted) {
      setIsSkillUploaderOpen(true);
      return;
    }
    if (licenseVerified !== null) {
      if (licenseVerified === true) {
        setIsSkillUploaderOpen(true);
        return;
      }
      setTimeout(() => {
        const urlSearchParams = new URLSearchParams(window.location.search);
        if (
          urlSearchParams.get("thankyou") ||
          urlSearchParams.get("paddle_transaction_id") ||
          window.location.hash === "#thankyou" ||
          window.__STOP_LANDING_PAGE
        ) {
          setIsSkillUploaderOpen(true);
          return;
        }
        if (window.location.hash === "#show-license") {
          setIsSkillUploaderOpen(true);
          setIsLicenseKeyDialogOpen(true);
        } else {
          const handleTrackVercelEvent = () => {
            const orAssignAbVariant = getOrAssignAbVariant(AB_LANDING_CTA_KEY);
            setIsLandingPageOpen(true);
            trackVercelEvent("show-landing-page", {
              [AB_LANDING_CTA_KEY]: orAssignAbVariant,
            });
          };
          if (!(isOwnAppUrl(window.location.origin) && !resolveStoredLocale())) {
            handleTrackVercelEvent();
            return;
          }
          const browserLocale = detectBrowserLocale();
          syncSiteLocaleCookie(browserLocale);
          if (browserLocale === i18n.locale) {
            handleTrackVercelEvent();
            return;
          }
          loadLocale(browserLocale)
            .then(() => {
              document.documentElement.setAttribute("lang", i18n.locale);
            })
            .finally(handleTrackVercelEvent);
        }
      }, 500);
    }
  }, [hostConfig, licenseVerified]);
}
