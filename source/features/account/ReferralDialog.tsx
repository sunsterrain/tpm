import { tooltip } from "../../shared/ui/tooltip.ts";
import { ReferralShareButtons } from "./ReferralShareButtons.tsx";
import { CopyIcon } from "../../shared/icons/CopyIcon.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { useRef, useState } from "react";
import { GiftIcon } from "../../shared/icons/GiftIcon.tsx";

import { trackVercelEvent } from "./accountHelpers.ts";
import { i18n } from "@lingui/core";
import { Transition } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";

import { Box } from "../../shared/ui/Box.tsx";
import { DialogIconTile } from "../../shared/ui/layout/DialogIconTile.tsx";
import {
  ReferralEarnedRow,
  ReferralDialogDescription,
  ReferralDialogHeading,
  ReferralPopupCopyLink,
  ReferralPopupDialog,
  ReferralPopupDismissButton,
  ReferralPopupLink,
  ReferralPopupSnoozeButton,
} from "./ReferralDialogElements.tsx";
import type { MouseEventHandler } from "react";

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
        w="calc(100vw-2rem)"
        bottom="4"
        end="4"
        bottomSm="6"
        endSm="6"
        className="data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]"
        role="dialog"
        aria-labelledby="referral-tip-title"
      >
        <Stack padding="4" paddingSm="5">
          <Row align="start" gap="3">
            <DialogIconTile>
              <GiftIcon width="20px" height="20px" />
            </DialogIconTile>
            <Stack grow minZero>
              <SplitRow align="start" gap="2">
                <ReferralDialogHeading id="referral-tip-title">
                  <Trans id="LZs-zg" /* Earn 0.5 GB for every friend. */ />
                </ReferralDialogHeading>
                <ReferralPopupSnoozeButton
                  data-element-id="referral-popup-snooze-button"
                  type="button"
                  onClick={onSnooze}
                  {...tooltip(
                    i18n._({
                      id: "Dd7YLj" /* Maybe later */,
                    }),
                  )}
                  aria-label={i18n._({
                    id: "yz7wBu" /* Close */,
                  })}
                >
                  <CloseIcon size="4" />
                </ReferralPopupSnoozeButton>
              </SplitRow>
              <ReferralDialogDescription>
                <Trans
                  id="coArP_"
                  /* Share your link. When a friend buys a TypingMind license, both of you unlock <0>0.5 GB fre... */ components={{
                    0: <Text weight="semibold" tone="strong" />,
                  }}
                />
              </ReferralDialogDescription>
            </Stack>
          </Row>
          <Stack mt="4" position="relative">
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
              <CopyIcon size="3.5" />
              <Text ms="1.5" scale="xs" weight="semibold">
                {isLinkCopied
                  ? i18n._({
                      id: "PiH3UR" /* Copied! */,
                    })
                  : i18n._({
                      id: "he3ygx" /* Copy */,
                    })}
              </Text>
            </ReferralPopupCopyLink>
          </Stack>
          <ReferralShareButtons buttonClassName={buttonClassName} shareLinks={shareLinks} />
          <ReferralEarnedRow>
            <Box tone="soft">
              <Trans
                id="_bZKOT"
                /* <0>{totalGBEarned} GB</0> earned · <1>{friendsPurchased}</1> friends */ values={{
                  totalGBEarned,
                  friendsPurchased,
                }}
                components={{
                  0: <Text tone="heading" weight="semibold" />,
                  1: <Text tone="heading" weight="semibold" />,
                }}
              />
            </Box>
            <ReferralPopupDismissButton
              data-element-id="referral-popup-dismiss-button"
              type="button"
              onClick={onDismissForever}
            >
              <Trans id="VbN7mk" /* Don't show again */ />
            </ReferralPopupDismissButton>
          </ReferralEarnedRow>
        </Stack>
      </ReferralPopupDialog>
    </Transition>
  );
}
