import { CopyIcon } from "../icons/CopyIcon.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { useRef, useState } from "react";
import "../ChatPage.jsx";
import { AccountView3, AccountView2 } from "../Account.jsx";
import { MailIcon } from "../Account.jsx";
import { GiftIcon } from "../Account.jsx";
import "../ChatUtilities.jsx";
import { trackVercelEvent } from "../Account.jsx";
import { i18n } from "@lingui/core";
import { Transition } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";

import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { SemiboldSlateSpan } from "../components/common/SemiboldSlateSpan.jsx";
import { Box } from "../components/ui/Box.jsx";

import { DialogIconTile } from "../components/layout/DialogIconTile.jsx";
import {
  Gb0EarnedRow,
  ReferralDialogDescription,
  ReferralDialogHeading,
  ReferralPopupCopyLink,
  ReferralPopupDialog,
  ReferralPopupDismissButton,
  ReferralPopupLink,
  ReferralPopupSnoozeButton,
} from "./ReferralDialogElements.jsx";
export function ReferralDialog({ show, referral, onSnooze, onDismissForever }) {
  const [isLinkCopied, setIsLinkCopied] = useState(false);
  const inputRef = useRef(null);
  const { link, friendsPurchased, totalGBEarned } = referral;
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
      setIsLinkCopied(true);
      trackVercelEvent("referral-link-copied", {
        source: "modal",
      });
      setTimeout(() => setIsLinkCopied(false), 2e3);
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
        className="bottom-4 end-4 sm:bottom-6 sm:end-6 w-[calc(100vw-2rem)] data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]"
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
                  data-tooltip-id="global"
                  data-tooltip-content={i18n._({
                    id: "Dd7YLj" /* Maybe later */,
                  })}
                  aria-label={i18n._({
                    id: "yz7wBu" /* Close */,
                  })}
                >
                  <CloseIcon className="w-4 h-4" />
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
              onClick={(event) => event.target.select()}
            />
            <ReferralPopupCopyLink
              data-element-id="referral-popup-copy-link-button"
              type="button"
              onClick={handleClick}
            >
              <CopyIcon className="w-3.5 h-3.5" />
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
          <ResponsiveGrid columns={3} gap={2} mt="3">
            <button
              data-element-id="referral-popup-share-email-button"
              type="button"
              className={buttonClassName}
              onClick={() => {
                trackVercelEvent("referral-link-shared", {
                  channel: "email",
                });
                window.open(shareLinks.email, "_blank", "noopener,noreferrer");
              }}
            >
              <MailIcon className="w-3.5 h-3.5" />
              <span>
                <Trans id="O3oNi5" /* Email */ />
              </span>
            </button>
            <button
              data-element-id="referral-popup-share-x-button"
              type="button"
              className={buttonClassName}
              onClick={() => {
                trackVercelEvent("referral-link-shared", {
                  channel: "x",
                });
                window.open(shareLinks.x, "_blank", "noopener,noreferrer");
              }}
            >
              <AccountView3 className="w-3.5 h-3.5" />
              <span>
                <Trans id="0gv-T2" /* X */ />
              </span>
            </button>
            <button
              data-element-id="referral-popup-share-linkedin-button"
              type="button"
              className={buttonClassName}
              onClick={() => {
                trackVercelEvent("referral-link-shared", {
                  channel: "linkedin",
                });
                window.open(
                  shareLinks.linkedin,
                  "_blank",
                  "noopener,noreferrer",
                );
              }}
            >
              <AccountView2 className="w-3.5 h-3.5" />
              <span>
                <Trans id="gggTBm" /* LinkedIn */ />
              </span>
            </button>
          </ResponsiveGrid>
          <Gb0EarnedRow>
            <Box tone="soft">
              <Trans
                id="_bZKOT"
                /* <0>{totalGBEarned} GB</0> earned · <1>{friendsPurchased}</1> friends */ values={{
                  totalGBEarned,
                  friendsPurchased,
                }}
                components={{
                  0: <SemiboldSlateSpan />,
                  1: <SemiboldSlateSpan />,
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
          </Gb0EarnedRow>
        </Stack>
      </ReferralPopupDialog>
    </Transition>
  );
}
