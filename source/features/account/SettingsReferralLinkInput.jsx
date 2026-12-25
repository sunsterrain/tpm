import { CopyIcon } from "../../shared/icons/CopyIcon.jsx";
import { useEffect, useRef, useState } from "react";
import {
  MailIcon,
  GiftIcon,
  LinkedInShareIcon,
  XLogoIcon,
  ReferralOfferCard,
  ReferralStat,
} from "./AccountIconsAndCards.jsx";
import { trackVercelEvent, referralBonusHardCapGB } from "./accountHelpers.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { AccountActionButton } from "./AccountActionButton.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { SemiboldSlateSpan } from "../../shared/ui/common/SemiboldSlateSpan.jsx";
import { CapsSectionHeading } from "../../shared/ui/text/CapsSectionHeading.jsx";
import {
  NoReferralsSection,
  NoReferralsText,
  RecentReferralList,
  ReferralDate,
  ReferralEmptyIcon,
  ReferralErrorBox,
  ReferralRewardText,
  ReferralRuleList,
  SettingsReferralCopyButton,
  SettingsReferralLink,
  TermsSection,
  YourUniqueLinkLabel,
} from "./SettingsReferralLinkInputElements.jsx";

export function SettingsReferralLinkInput() {
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [referral, setReferral] = useState(null);
  const [isCopied, setIsCopied] = useState(false);
  const inputRef = useRef(null);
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
      <div className="text-sm text-slate-500 dark:text-slate-400 py-4">
        <Trans id="Pwqkdw" /* Loading… */ />
      </div>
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
  const encodeURIComponentResult = encodeURIComponent(
    i18n._({
      id: "H9aPbU" /* Try TypingMind — a BYOK chat app for AI power users. Use my invite link and we both get 0.... */,
    }),
  );
  const encodeURIComponentResult2 = encodeURIComponent(link);
  const encodeURIComponentResult3 = encodeURIComponent(
    i18n._({
      id: "CXegmm" /* Try TypingMind */,
    }),
  );
  const shareLinks = {
    email: `mailto:?subject=${encodeURIComponentResult3}&body=${encodeURIComponentResult}%20${encodeURIComponentResult2}`,
    x: `https://twitter.com/intent/tweet?text=${encodeURIComponentResult}&url=${encodeURIComponentResult2}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponentResult2}`,
  };
  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setIsCopied(true);
      trackVercelEvent("referral-link-copied", {
        source: "settings",
      });
      setTimeout(() => setIsCopied(false), 2e3);
    } catch (error) {
      console.error("clipboard write failed", error);
      if (inputRef.current) {
        inputRef.current.select();
      }
    }
  };
  return (
    <div>
      <ReferralOfferCard />
      <ResponsiveGrid columns={2} gap={3} mb="6">
        <ReferralStat
          label={i18n._({
            id: "z4ZWde" /* You've earned */,
          })}
          friendsPurchased={`${totalGBEarned} GB`}
        />
        <ReferralStat
          label={i18n._({
            id: "P4bhCz" /* Friends who bought */,
          })}
          friendsPurchased={friendsPurchased}
        />
      </ResponsiveGrid>
      <YourUniqueLinkLabel>
        <Trans id="GLkg7p" /* Your unique link */ />
      </YourUniqueLinkLabel>
      <Stack position="relative" mb="3">
        <SettingsReferralLink
          data-element-id="settings-referral-link-input"
          ref={inputRef}
          type="text"
          readOnly={true}
          value={link}
          onClick={(event) => event.target.select()}
        />
        <SettingsReferralCopyButton
          data-element-id="settings-referral-copy-button"
          type="button"
          onClick={handleClick}
          data-tooltip-id="global"
          data-tooltip-content={
            isCopied
              ? i18n._({
                  id: "PiH3UR" /* Copied! */,
                })
              : i18n._({
                  id: "y1eoq1" /* Copy link */,
                })
          }
        >
          <CopyIcon className="w-4 h-4" />
          <Text ms="2" scale="sm" weight="semibold">
            {isCopied
              ? i18n._({
                  id: "PiH3UR" /* Copied! */,
                })
              : i18n._({
                  id: "he3ygx" /* Copy */,
                })}
          </Text>
        </SettingsReferralCopyButton>
      </Stack>
      <ResponsiveGrid columns={3} gap={2} mb="8">
        <AccountActionButton
          data-element-id="settings-referral-share-email-button"
          mode="auto"
          size="medium"
          className="h-11 gap-2"
          onClick={() => {
            trackVercelEvent("referral-link-shared", {
              channel: "email",
              source: "settings",
            });
            window.open(shareLinks.email, "_blank", "noopener,noreferrer");
          }}
        >
          <MailIcon className="w-4 h-4" />
          <span>
            <Trans id="O3oNi5" /* Email */ />
          </span>
        </AccountActionButton>
        <AccountActionButton
          data-element-id="settings-referral-share-x-button"
          mode="auto"
          size="medium"
          className="h-11 gap-2"
          onClick={() => {
            trackVercelEvent("referral-link-shared", {
              channel: "x",
              source: "settings",
            });
            window.open(shareLinks.x, "_blank", "noopener,noreferrer");
          }}
        >
          <XLogoIcon className="w-4 h-4" />
          <span>
            <Trans id="0gv-T2" /* X */ />
          </span>
        </AccountActionButton>
        <AccountActionButton
          data-element-id="settings-referral-share-linkedin-button"
          mode="auto"
          size="medium"
          className="h-11 gap-2"
          onClick={() => {
            trackVercelEvent("referral-link-shared", {
              channel: "linkedin",
              source: "settings",
            });
            window.open(shareLinks.linkedin, "_blank", "noopener,noreferrer");
          }}
        >
          <LinkedInShareIcon className="w-4 h-4" />
          <span>
            <Trans id="gggTBm" /* LinkedIn */ />
          </span>
        </AccountActionButton>
      </ResponsiveGrid>
      {recentReferrals && recentReferrals.length ? (
        <div>
          <CapsSectionHeading>
            <Trans id="MVQNt0" /* Recent referrals */ />
          </CapsSectionHeading>
          <RecentReferralList>
            {recentReferrals.map((recentReferral, index) => (
              <SplitRow as="li" px="4" py="3" fill="page" key={index}>
                <Row gap="3" minZero>
                  <ReferralRewardText>+0.5</ReferralRewardText>
                  <Text scale="sm" tone="heading" truncate>
                    {recentReferral.maskedEmail}
                  </Text>
                </Row>
                <ReferralDate>
                  {recentReferral.createdAt
                    ? new Date(recentReferral.createdAt).toLocaleDateString()
                    : ""}
                </ReferralDate>
              </SplitRow>
            ))}
          </RecentReferralList>
        </div>
      ) : (
        <NoReferralsSection>
          <ReferralEmptyIcon>
            <GiftIcon width="20px" height="20px" />
          </ReferralEmptyIcon>
          <NoReferralsText>
            <Trans
              id="PWOdIg" /* No referrals yet. Share your link to get started — every friend who buys a license adds 0.... */
            />
          </NoReferralsText>
        </NoReferralsSection>
      )}
      <TermsSection>
        <CapsSectionHeading>
          <Trans id="4Y5H-g" /* Terms */ />
        </CapsSectionHeading>
        <ReferralRuleList>
          <li>
            <Trans
              id="IhPzAI"
              /* You can earn up to <0>{REFERRAL_BONUS_HARD_CAP_GB} GB</0> of cloud storage in total throug... */ values={{
                REFERRAL_BONUS_HARD_CAP_GB: referralBonusHardCapGB,
              }}
              components={{
                0: <SemiboldSlateSpan />,
              }}
            />
          </li>
          <li>
            <Trans
              id="B7Vt1l" /* The 0.5 GB bonus will be removed from your account if your friend requests a refund for th... */
            />
          </li>
        </ReferralRuleList>
      </TermsSection>
    </div>
  );
}
