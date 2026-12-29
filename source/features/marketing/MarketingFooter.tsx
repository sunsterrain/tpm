import { FooterLinkColumns } from "./FooterLinkColumns.tsx";

import { FooterSignUpPanel } from "./FooterSignUpPanel.tsx";

import { useState } from "react";
import { LandingSpacer } from "./LandingSpacer.tsx";

import { useSiteLocale } from "../../i18n/SiteLocaleHook.tsx";

import { TeamPromotionPanel } from "./TeamPromotionPanel.tsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { useLingui } from "@lingui/react";
import { toast } from "react-hot-toast";
import type { MouseEvent, SubmitEvent } from "react";

interface MarketingFooterProps {
  handleBuyLicenseKey: () => void;
  handleTryForFree: (event: MouseEvent<any>) => void;
  showTeamAdCTA?: boolean;
  showBuyCTA?: boolean;
}

export function MarketingFooter({
  handleBuyLicenseKey,
  handleTryForFree,
  showTeamAdCTA = true,
  showBuyCTA = true,
}: MarketingFooterProps) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cfToken, setCfToken] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [showOnVerifyRefreshKey, setShowOnVerifyRefreshKey] = useState(false);
  const { i18n, _ } = useLingui();
  const { localizeHref, rememberPageLocale } = useSiteLocale();
  const handleSubmit = async (event: SubmitEvent<any>) => {
    event.preventDefault();
    if (!isSubmitting && cfToken) {
      try {
        setIsSubmitting(true);
        const response = await fetch("/api/subsystems/subscribe-newsletter", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            cfToken,
          }),
        });
        if (!response.ok) {
          setIsSubmitting(false);
          const responseData = await response.json();
          toast.error(
            handleI18nMessage({
              i18n,
              message: responseData.userMessage,
            }) ||
              _({
                id: "kXRNtI" /* Failed to subscribe to the newsletter. Please try again. */,
              }),
            {
              duration: 5000,
            },
          );
          return;
        }
        setIsSubmitting(false);
        setEmail("");
        toast.success(
          _({
            id: "hIaynT" /* Successfully subscribed to the newsletter! */,
          }),
          {
            duration: 5000,
          },
        );
      } catch (error) {
        console.error("Error subscribing to newsletter:", error);
        setIsSubmitting(false);
        toast.error(
          _({
            id: "kXRNtI" /* Failed to subscribe to the newsletter. Please try again. */,
          }),
          {
            duration: 5000,
          },
        );
      } finally {
        setCfToken("");
        setRefreshKey((previousRefreshKey) => previousRefreshKey + 1);
      }
    }
  };
  return (
    <>
      {showTeamAdCTA ? <TeamPromotionPanel /> : null}
      {showBuyCTA ? (
        <>
          <LandingSpacer />
          <FooterSignUpPanel
            rememberPageLocale={rememberPageLocale}
            handleBuyLicenseKey={handleBuyLicenseKey}
            handleTryForFree={handleTryForFree}
            handleSubmit={handleSubmit}
            email={email}
            setEmail={setEmail}
            setShowOnVerifyRefreshKey={setShowOnVerifyRefreshKey}
            isSubmitting={isSubmitting}
            showOnVerifyRefreshKey={showOnVerifyRefreshKey}
            turnstileToken={cfToken}
            setCfToken={setCfToken}
            refreshKey={refreshKey}
          />
        </>
      ) : null}
      <LandingSpacer />
      <FooterLinkColumns localizeHref={localizeHref} rememberPageLocale={rememberPageLocale} />
    </>
  );
}
