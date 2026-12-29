import { tooltip } from "../../shared/ui/tooltip.ts";
import { ReferralOfferCard } from "./ReferralOfferCard.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { ReferralStat } from "./ReferralStat.tsx";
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
} from "./ReferralSettingsElements.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CopyIcon } from "../../shared/icons/CopyIcon.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { AccountActionButton } from "./AccountActionButton.tsx";
import { trackVercelEvent, referralBonusHardCapGB } from "./accountHelpers.ts";
import { MailIcon } from "../../shared/icons/MailIcon.tsx";
import { XLogoIcon, LinkedInShareIcon } from "../../shared/icons/libraryIcons.ts";
import { CapsSectionHeading } from "./ui/CapsSectionHeading.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { GiftIcon } from "../../shared/icons/GiftIcon.tsx";
import type { MouseEventHandler, RefObject } from "react";

interface ReferralOverviewProps {
  totalGBEarned: any;
  friendsPurchased: string;
  linkInputRef: RefObject<HTMLInputElement | null>;
  referralLink: string | number | string[];
  copyReferralLink: MouseEventHandler<HTMLButtonElement>;
  isCopied: boolean;
  shareLinks: { email: string; x: string; linkedin: string };
  recentReferrals: any[];
}

export function ReferralOverview({
  totalGBEarned,
  friendsPurchased,
  linkInputRef,
  referralLink,
  copyReferralLink,
  isCopied,
  shareLinks,
  recentReferrals,
}: ReferralOverviewProps) {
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
          onClick={(event: any) => event.target.select()}
        />
        <SettingsReferralCopyButton
          data-element-id="settings-referral-copy-button"
          type="button"
          onClick={copyReferralLink}
          {...tooltip(
            isCopied
              ? i18n._({
                  id: "PiH3UR" /* Copied! */,
                })
              : i18n._({
                  id: "y1eoq1" /* Copy link */,
                }),
          )}
        >
          <CopyIcon size="4" />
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
          <MailIcon size="4" />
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
