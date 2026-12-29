import { Box } from "../../shared/ui/Box.tsx";
import { ReferralOverview } from "./ReferralOverview.tsx";

import { useEffect, useRef, useState } from "react";

import { ReferralOfferCard } from "./ReferralOfferCard.tsx";

import { trackVercelEvent } from "./accountHelpers.ts";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";

import { ReferralErrorBox } from "./ReferralSettingsElements.tsx";

export function ReferralSettings() {
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [referral, setReferral] = useState<
    | { link: any; friendsPurchased: any; totalGBEarned: any; recentReferrals: any }
    | null
    | undefined
  >(null);
  const [isCopied, setIsCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    let isCancelled = false;
    (async () => {
      try {
        setIsLoading(true);
        setErrorMessage(null);
        const response = await fetch("/api/cloud/me");
        if (response.status >= 400) {
          const responseData = await response.json().catch(() => ({}));
          if (!isCancelled) {
            setErrorMessage(
              handleI18nMessage({
                i18n,
                message: responseData.userMessage,
              }) ||
                i18n._({
                  id: "fWsBTs" /* Something went wrong. Please try again. */,
                }),
            );
          }
          return;
        }
        const json = await response.json();
        if (!isCancelled) {
          setReferral(json.referral);
        }
      } catch (error) {
        console.error(error);
        if (!isCancelled) {
          setErrorMessage(
            i18n._({
              id: "fWsBTs" /* Something went wrong. Please try again. */,
            }),
          );
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    })();
    return () => {
      isCancelled = true;
    };
  }, []);
  if (isLoading)
    return (
      <Box tone="soft" textSize="sm" py="4">
        <Trans id="Pwqkdw" /* Loading… */ />
      </Box>
    );
  if (errorMessage || !referral)
    return (
      <div>
        <ReferralOfferCard />
        <ReferralErrorBox>
          {errorMessage ||
            i18n._({
              id: "fWsBTs" /* Something went wrong. Please try again. */,
            })}
        </ReferralErrorBox>
      </div>
    );
  const { link, friendsPurchased, totalGBEarned, recentReferrals } = referral;
  const encodedMessage = encodeURIComponent(
    i18n._({
      id: "H9aPbU" /* Try TypingMind — a BYOK chat app for AI power users. Use my invite link and we both get 0.... */,
    }),
  );
  const encodedLink = encodeURIComponent(link);
  const encodedTitle = encodeURIComponent(
    i18n._({
      id: "CXegmm" /* Try TypingMind */,
    }),
  );
  const shareLinks = {
    email: `mailto:?subject=${encodedTitle}&body=${encodedMessage}%20${encodedLink}`,
    x: `https://twitter.com/intent/tweet?text=${encodedMessage}&url=${encodedLink}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedLink}`,
  };
  const copyReferralLink = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setIsCopied(true);
      trackVercelEvent("referral-link-copied", {
        source: "settings",
      });
      setTimeout(() => setIsCopied(false), 2000);
    } catch (error) {
      console.error("clipboard write failed", error);
      if (inputRef.current) {
        inputRef.current.select();
      }
    }
  };
  return (
    <ReferralOverview
      totalGBEarned={totalGBEarned}
      friendsPurchased={friendsPurchased}
      linkInputRef={inputRef}
      referralLink={link}
      copyReferralLink={copyReferralLink}
      isCopied={isCopied}
      shareLinks={shareLinks}
      recentReferrals={recentReferrals}
    />
  );
}
