import { ReferralOfferCard } from "./ReferralOfferCard.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { ReferralStat } from "./ReferralStat.jsx";
import { i18n } from "@lingui/core";
import {
  YourUniqueLinkLabel,
  SettingsReferralLink,
  SettingsReferralCopyButton,
  RecentReferralList,
  ReferralRewardText,
  ReferralDate,
  NoReferralsSection,
  ReferralEmptyIcon,
  NoReferralsText,
  TermsSection,
  ReferralRuleList,
} from "./ReferralSettingsElements.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CopyIcon } from "../../shared/icons/CopyIcon.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { AccountActionButton } from "./AccountActionButton.jsx";
import { trackVercelEvent, referralBonusHardCapGB } from "./accountHelpers.js";
import { MailIcon } from "../../shared/icons/MailIcon.jsx";
import { XLogoIcon } from "../../shared/icons/XLogoIcon.jsx";
import { LinkedInShareIcon } from "../../shared/icons/LinkedInShareIcon.jsx";
import { CapsSectionHeading } from "./ui/CapsSectionHeading.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { GiftIcon } from "../../shared/icons/GiftIcon.jsx";

export function ReferralOverview({
  totalGBEarned,
  friendsPurchased,
  linkInputRef,
  referralLink,
  copyReferralLink,
  isCopied,
  shareLinks,
  recentReferrals,
}) {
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
          ref={linkInputRef}
          type="text"
          readOnly={true}
          value={referralLink}
          onClick={(event) => event.target.select()}
        />
        <SettingsReferralCopyButton
          data-element-id="settings-referral-copy-button"
          type="button"
          onClick={copyReferralLink}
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
                0: <Text tone="heading" weight="semibold" />,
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
