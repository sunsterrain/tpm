import { type ComponentProps, type MouseEventHandler, useRef, useState } from "react";

import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import { type FieldProps, Field } from "../../shared/ui/Field.tsx";

import { tooltip } from "../../shared/ui/tooltip.ts";
import { ReferralShareButtons } from "./ReferralShareButtons.tsx";
import { CopyIcon } from "../../shared/icons/CopyIcon.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { GiftIcon } from "../../shared/icons/GiftIcon.tsx";

import { trackVercelEvent } from "./accountHelpers.ts";
import { i18n } from "@lingui/core";
import { Transition } from "@headlessui/react";
import { Trans } from "@lingui/react";

import { DialogIconTile } from "../../shared/ui/layout/DialogIconTile.tsx";

interface ReferralDialogProps {
  show: boolean;
  referral: { link: string; friendsPurchased: any; totalGBEarned: any };
  onSnooze: MouseEventHandler<HTMLButtonElement>;
  onDismissForever: MouseEventHandler<HTMLButtonElement>;
}

export function ReferralDialog({
  show,
  referral,
  onSnooze,
  onDismissForever,
}: ReferralDialogProps) {
  const [isLinkCopied, setIsLinkCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { link, friendsPurchased, totalGBEarned } = referral;
  const encodedMessage = encodeURIComponent(
    i18n._(
      "Try TypingMind — a BYOK chat app for AI power users. Use my invite link and we both get 0.5 GB of free cloud storage:",
    ),
  );
  const encodedLink = encodeURIComponent(link);
  const encodedTitle = encodeURIComponent(i18n._("Try TypingMind"));
  const shareLinks = {
    email: `mailto:?subject=${encodedTitle}&body=${encodedMessage}%20${encodedLink}`,
    x: `https://twitter.com/intent/tweet?text=${encodedMessage}&url=${encodedLink}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedLink}`,
  };
  const copyReferralLink = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setIsLinkCopied(true);
      trackVercelEvent("referral-link-copied", {
        source: "modal",
      });
      setTimeout(() => setIsLinkCopied(false), 2000);
    } catch (error) {
      console.error("clipboard write failed", error);
      if (inputRef.current) {
        inputRef.current.select();
      }
    }
  };
  const buttonClassName =
    "inline-flex items-center justify-center gap-1.5 h-9 rounded-lg text-xs font-semibold border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 active:bg-slate-200 dark:active:bg-white/15 transition-colors focus-visible:outline-blue-600";
  return (
    <Transition show={show}>
      <ReferralPopupDialog
        data-element-id="referral-popup-dialog"
        className="w-[calc(100vw-2rem)] bottom-4 end-4 sm:bottom-6 sm:end-6 data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]"
        role="dialog"
        aria-labelledby="referral-tip-title"
      >
        <div className="p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <DialogIconTile>
              <GiftIcon width="20px" height="20px" />
            </DialogIconTile>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start gap-2">
                <h3
                  className="text-base font-bold tracking-tight text-slate-900 dark:text-white leading-tight"
                  id="referral-tip-title"
                >
                  <Trans id="Earn 0.5 GB for every friend." />
                </h3>
                <ReferralPopupSnoozeButton
                  data-element-id="referral-popup-snooze-button"
                  type="button"
                  onClick={onSnooze}
                  {...tooltip(i18n._("Maybe later"))}
                  aria-label={i18n._("Close")}
                >
                  <CloseIcon className="w-4 h-4" />
                </ReferralPopupSnoozeButton>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-xs mt-1 sm:text-sm">
                <Trans
                  id="Share your link. When a friend buys a TypingMind license, both of you unlock <0>0.5 GB free cloud storage</0> — yours forever."
                  components={{
                    0: <span className="font-semibold text-slate-900 dark:text-white" />,
                  }}
                />
              </p>
            </div>
          </div>
          <div className="mt-4 relative">
            <ReferralPopupLink
              data-element-id="referral-popup-link-input"
              ref={inputRef}
              type="text"
              readOnly={true}
              value={link}
              onClick={(event: any) => event.target.select()}
            />
            <ReferralPopupCopyLink
              data-element-id="referral-popup-copy-link-button"
              type="button"
              onClick={copyReferralLink}
            >
              <CopyIcon className="w-3.5 h-3.5" />
              <span className="ms-1.5 text-xs font-semibold">
                {isLinkCopied ? i18n._("Copied!") : i18n._("Copy")}
              </span>
            </ReferralPopupCopyLink>
          </div>
          <ReferralShareButtons buttonClassName={buttonClassName} shareLinks={shareLinks} />
          <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-200 dark:border-white/10 text-xs">
            <div className="text-slate-500 dark:text-slate-400">
              <Trans
                id="<0>{totalGBEarned} GB</0> earned · <1>{friendsPurchased}</1> {friendsPurchased, plural, one {friend} other {friends}}"
                values={{
                  totalGBEarned,
                  friendsPurchased,
                }}
                components={{
                  0: <span className="text-slate-700 dark:text-slate-200 font-semibold" />,
                  1: <span className="text-slate-700 dark:text-slate-200 font-semibold" />,
                }}
              />
            </div>
            <Button
              className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 font-medium transition-colors focus-visible:outline-blue-600"
              data-element-id="referral-popup-dismiss-button"
              type="button"
              onClick={onDismissForever}
            >
              <Trans id="Don't show again" />
            </Button>
          </div>
        </div>
      </ReferralPopupDialog>
    </Transition>
  );
}

function ReferralPopupDialog({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`transition data-[closed]:opacity-0 data-[enter]:data-[closed]:translate-y-[calc(100%+100px)] text-slate-900 dark:text-white border-slate-200 dark:border-white/10 bg-white dark:bg-zinc-900 fixed rounded-2xl border z-[100] shadow-2xl max-w-md duration-300 ${className ?? ""}`}
      {...props}
    />
  );
}

function ReferralPopupSnoozeButton(props: ButtonProps) {
  return (
    <Button
      className="text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 rounded-md transition-colors p-1 focus-visible:outline-blue-600 -me-1 -mt-1 hover:bg-slate-100 dark:hover:bg-white/10"
      {...props}
    />
  );
}

function ReferralPopupLink(props: FieldProps) {
  return (
    <Field
      layout="filled"
      className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white rounded-lg w-full ps-3 h-10 font-mono sm:text-sm text-xs pe-20 truncate"
      {...props}
    />
  );
}

function ReferralPopupCopyLink(props: ButtonProps) {
  return (
    <Button
      className="hover:bg-slate-200 active:bg-slate-300 dark:hover:bg-white/10 dark:active:bg-white/15 inline-flex items-center justify-center text-slate-700 dark:text-slate-200 rounded-md transition-colors absolute focus-visible:outline-blue-600 px-2.5 end-1 top-1 bottom-1"
      {...props}
    />
  );
}
