import type { ComponentProps, MouseEventHandler, RefObject } from "react";
import { type FieldProps, Field } from "../../shared/ui/Field.tsx";
import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { tooltip } from "../../shared/ui/tooltip.ts";
import { ReferralOfferCard } from "./ReferralOfferCard.tsx";

import { ReferralStat } from "./ReferralStat.tsx";
import { i18n } from "@lingui/core";

import { Trans } from "@lingui/react";

import { CopyIcon } from "../../shared/icons/CopyIcon.tsx";

import { AccountActionButton } from "./AccountActionButton.tsx";
import { trackVercelEvent, referralBonusHardCapGB } from "./accountHelpers.ts";
import { MailIcon } from "../../shared/icons/MailIcon.tsx";
import { XLogoIcon, LinkedInShareIcon } from "../../shared/icons/libraryIcons.ts";
import { CapsSectionHeading } from "./ui/CapsSectionHeading.tsx";

import { GiftIcon } from "../../shared/icons/GiftIcon.tsx";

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
      <div className="grid grid-cols-2 gap-3 mb-6">
        <ReferralStat label={i18n._("You've earned")} friendsPurchased={`${totalGBEarned} GB`} />
        <ReferralStat label={i18n._("Friends who bought")} friendsPurchased={friendsPurchased} />
      </div>
      <label className="text-slate-500 dark:text-slate-400 uppercase tracking-wide block text-xs font-semibold mb-2">
        <Trans id="Your unique link" />
      </label>
      <div className="relative mb-3">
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
          {...tooltip(isCopied ? i18n._("Copied!") : i18n._("Copy link"))}
        >
          <CopyIcon className="w-4 h-4" />
          <span className="ms-2 text-sm font-semibold">
            {isCopied ? i18n._("Copied!") : i18n._("Copy")}
          </span>
        </SettingsReferralCopyButton>
      </div>
      <div className="grid grid-cols-3 gap-2 mb-8">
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
            <Trans id="Email" />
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
            <Trans id="X" />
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
            <Trans id="LinkedIn" />
          </span>
        </AccountActionButton>
      </div>
      {recentReferrals && recentReferrals.length ? (
        <div>
          <CapsSectionHeading>
            <Trans id="Recent referrals" />
          </CapsSectionHeading>
          <ul className="divide-y divide-slate-200 dark:divide-white/10 border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden border">
            {recentReferrals.map((recentReferral, index) => (
              <li
                className="flex justify-between items-center px-4 py-3 bg-white dark:bg-zinc-900"
                key={index}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <ReferralRewardText>+0.5</ReferralRewardText>
                  <span className="text-sm text-slate-700 dark:text-slate-200 truncate">
                    {recentReferral.maskedEmail}
                  </span>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 ms-2 flex-shrink-0">
                  {recentReferral.createdAt
                    ? new Date(recentReferral.createdAt).toLocaleDateString()
                    : ""}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <NoReferralsSection>
          <ReferralEmptyIcon>
            <GiftIcon width="20px" height="20px" />
          </ReferralEmptyIcon>
          <p className="text-slate-600 dark:text-slate-300 text-sm max-w-sm mx-auto">
            <Trans id="No referrals yet. Share your link to get started — every friend who buys a license adds 0.5 GB to your account, forever." />
          </p>
        </NoReferralsSection>
      )}
      <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/10">
        <CapsSectionHeading>
          <Trans id="Terms" />
        </CapsSectionHeading>
        <ul className="text-slate-500 dark:text-slate-400 space-y-1.5 text-xs ps-5 list-disc">
          <li>
            <Trans
              id="You can earn up to <0>{REFERRAL_BONUS_HARD_CAP_GB} GB</0> of cloud storage in total through the referral program."
              values={{
                REFERRAL_BONUS_HARD_CAP_GB: referralBonusHardCapGB,
              }}
              components={{
                0: <span className="text-slate-700 dark:text-slate-200 font-semibold" />,
              }}
            />
          </li>
          <li>
            <Trans id="The 0.5 GB bonus will be removed from your account if your friend requests a refund for their license purchase." />
          </li>
        </ul>
      </div>
    </div>
  );
}

function SettingsReferralLink(props: FieldProps) {
  return (
    <Field
      layout="filled"
      className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white rounded-xl w-full text-sm ps-4 h-12 placeholder:text-slate-400 font-mono dark:placeholder:text-slate-400 pe-28 grow truncate"
      {...props}
    />
  );
}

function SettingsReferralCopyButton(props: ButtonProps) {
  return (
    <Button
      className="hover:bg-slate-200 active:bg-slate-300 dark:hover:bg-white/10 dark:active:bg-white/15 inline-flex items-center justify-center text-slate-700 dark:text-slate-200 rounded-lg transition-colors px-3 absolute focus-visible:outline-blue-600 end-1.5 top-1.5 bottom-1.5"
      {...props}
    />
  );
}

function ReferralRewardText(props: ComponentProps<"span">) {
  return (
    <span
      className="text-green-600 dark:text-green-400 flex items-center h-8 w-8 text-xs font-bold rounded-full justify-center flex-shrink-0 bg-green-50 dark:bg-green-500/10"
      {...props}
    />
  );
}

function NoReferralsSection(props: ComponentProps<"div">) {
  return (
    <div
      className="rounded-2xl border border-dashed border-slate-300 dark:border-white/10 px-6 py-8 text-center"
      {...props}
    />
  );
}

function ReferralEmptyIcon(props: ComponentProps<"div">) {
  return (
    <div
      className="text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-white/5 h-10 w-10 flex items-center justify-center rounded-xl mb-3 mx-auto"
      {...props}
    />
  );
}
