import { CopyIcon } from "../icons/CopyIcon.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import * as React from "react";
import "../ChatPage.jsx";
import { AccountView3, AccountView2 } from "../Account.jsx";
import { MailIcon } from "../Account.jsx";
import { GiftIcon } from "../Account.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { trackVercelEvent } from "../Account.jsx";
import { i18n } from "@lingui/core";
import { Transition } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { RowTop3 } from "../components/layout/Row.jsx";
import { ReferralPopupSnoozeButton } from "../components/buttons/ReferralPopupSnoozeButton.jsx";
import { ReferralPopupLinkInput } from "../components/forms/ReferralPopupLinkInput.jsx";
import { ReferralPopupCopyLinkButton } from "../components/buttons/ReferralPopupCopyLinkButton.jsx";
import { ReferralPopupDismissButton } from "../components/buttons/ReferralPopupDismissButton.jsx";
export function ReferralDialog({ show, referral, onSnooze, onDismissForever }) {
  let encodeURIComponentResult,
    encodeURIComponentResult2,
    encodeURIComponentResult3,
    [flag, setFlag] = React.useState(false),
    inputRef = React.useRef(null),
    { link: link2, friendsPurchased, totalGBEarned } = referral,
    value =
      ((encodeURIComponentResult = encodeURIComponent(
        i18n._({
          id: "H9aPbU",
        }),
      )),
      (encodeURIComponentResult2 = encodeURIComponent(link2)),
      (encodeURIComponentResult3 = encodeURIComponent(
        i18n._({
          id: "CXegmm",
        }),
      )),
      {
        email: `mailto:?subject=${encodeURIComponentResult3}&body=${encodeURIComponentResult}%20${encodeURIComponentResult2}`,
        x: `https://twitter.com/intent/tweet?text=${encodeURIComponentResult}&url=${encodeURIComponentResult2}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponentResult2}`,
      }),
    handleClick = async () => {
      try {
        await navigator.clipboard.writeText(link2);
        setFlag(true);
        trackVercelEvent("referral-link-copied", {
          source: "modal",
        });
        setTimeout(() => setFlag(false), 2e3);
      } catch (error) {
        console.error("clipboard write failed", error);
        inputRef.current && inputRef.current.select();
      }
    },
    text =
      "inline-flex items-center justify-center gap-1.5 h-9 rounded-lg text-xs font-semibold border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 active:bg-slate-200 dark:active:bg-white/15 transition-colors focus-visible:outline-blue-600";
  return (
    <Transition show={show}>
      <div
        data-element-id="referral-popup-dialog"
        className={joinClassNames(
          "transition duration-300",
          "fixed bottom-4 end-4 sm:bottom-6 sm:end-6",
          "bg-white dark:bg-zinc-900 text-slate-900 dark:text-white",
          "rounded-2xl shadow-2xl border border-slate-200 dark:border-white/10",
          "z-[100] w-[calc(100vw-2rem)] max-w-md",
          "data-[closed]:opacity-0",
          "data-[enter]:data-[closed]:translate-y-[calc(100%+100px)]",
          "data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]",
        )}
        role="dialog"
        aria-labelledby="referral-tip-title"
      >
        <div className="p-4 sm:p-5">
          <RowTop3>
            <div className="w-10 h-10 flex-shrink-0 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <GiftIcon width="20px" height="20px" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h3
                  id="referral-tip-title"
                  className="text-base font-bold tracking-tight text-slate-900 dark:text-white leading-tight"
                >
                  <Trans id="LZs-zg" />
                </h3>
                <ReferralPopupSnoozeButton
                  type="button"
                  onClick={onSnooze}
                  data-tooltip-id="global"
                  data-tooltip-content={i18n._({
                    id: "Dd7YLj",
                  })}
                  aria-label={i18n._({
                    id: "yz7wBu",
                  })}
                >
                  <CloseIcon className="w-4 h-4" />
                </ReferralPopupSnoozeButton>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <Trans
                  id="coArP_"
                  components={{
                    0: (
                      <span className="font-semibold text-slate-900 dark:text-white" />
                    ),
                  }}
                />
              </p>
            </div>
          </RowTop3>
          <div className="mt-4 relative">
            <ReferralPopupLinkInput
              ref={inputRef}
              type="text"
              readOnly={true}
              value={link2}
              onClick={(event) => event.target.select()}
            />
            <ReferralPopupCopyLinkButton type="button" onClick={handleClick}>
              <CopyIcon className="w-3.5 h-3.5" />
              <span className="ms-1.5 text-xs font-semibold">
                {flag
                  ? i18n._({
                      id: "PiH3UR",
                    })
                  : i18n._({
                      id: "he3ygx",
                    })}
              </span>
            </ReferralPopupCopyLinkButton>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <button
              data-element-id="referral-popup-share-email-button"
              type="button"
              className={text}
              onClick={() => {
                trackVercelEvent("referral-link-shared", {
                  channel: "email",
                });
                window.open(value.email, "_blank", "noopener,noreferrer");
              }}
            >
              <MailIcon className="w-3.5 h-3.5" />
              <span>
                <Trans id="O3oNi5" />
              </span>
            </button>
            <button
              data-element-id="referral-popup-share-x-button"
              type="button"
              className={text}
              onClick={() => {
                trackVercelEvent("referral-link-shared", {
                  channel: "x",
                });
                window.open(value.x, "_blank", "noopener,noreferrer");
              }}
            >
              <AccountView3 className="w-3.5 h-3.5" />
              <span>
                <Trans id="0gv-T2" />
              </span>
            </button>
            <button
              data-element-id="referral-popup-share-linkedin-button"
              type="button"
              className={text}
              onClick={() => {
                trackVercelEvent("referral-link-shared", {
                  channel: "linkedin",
                });
                window.open(value.linkedin, "_blank", "noopener,noreferrer");
              }}
            >
              <AccountView2 className="w-3.5 h-3.5" />
              <span>
                <Trans id="gggTBm" />
              </span>
            </button>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs">
            <div className="text-slate-500 dark:text-slate-400">
              <Trans
                id="_bZKOT"
                values={{
                  totalGBEarned,
                  friendsPurchased,
                }}
                components={{
                  0: (
                    <span className="font-semibold text-slate-700 dark:text-slate-200" />
                  ),
                  1: (
                    <span className="font-semibold text-slate-700 dark:text-slate-200" />
                  ),
                }}
              />
            </div>
            <ReferralPopupDismissButton
              type="button"
              onClick={onDismissForever}
            >
              <Trans id="VbN7mk" />
            </ReferralPopupDismissButton>
          </div>
        </div>
      </div>
    </Transition>
  );
}
