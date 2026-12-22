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
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { SemiboldSlateSpan } from "../components/common/SemiboldSlateSpan.jsx";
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
        <Stack padding="4" paddingSm="5">
          <Row align="start" gap="3">
            <div className="w-10 h-10 flex-shrink-0 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <GiftIcon width="20px" height="20px" />
            </div>
            <Stack grow minZero>
              <SplitRow align="start" gap="2">
                <Heading
                  level={3}
                  id="referral-tip-title"
                  scale="base"
                  weight="bold"
                  className="tracking-tight"
                  tone="strong"
                  extraClassName="leading-tight"
                >
                  <Trans id="LZs-zg" />
                </Heading>
                <button
                  data-element-id="referral-popup-snooze-button"
                  type="button"
                  onClick={onSnooze}
                  data-tooltip-id="global"
                  data-tooltip-content={i18n._({
                    id: "Dd7YLj",
                  })}
                  className="-me-1 -mt-1 p-1 rounded-md text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors focus-visible:outline-blue-600"
                  aria-label={i18n._({
                    id: "yz7wBu",
                  })}
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              </SplitRow>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <Trans
                  id="coArP_"
                  components={{
                    0: <Text weight="semibold" tone="strong" />,
                  }}
                />
              </p>
            </Stack>
          </Row>
          <Stack mt="4" position="relative">
            <input
              data-element-id="referral-popup-link-input"
              ref={inputRef}
              type="text"
              readOnly={true}
              value={link2}
              onClick={(event) => event.target.select()}
              className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white text-xs sm:text-sm ps-3 pe-20 focus:ring-blue-600 focus:ring-2 border-none rounded-lg h-10 w-full font-mono truncate"
            />
            <button
              data-element-id="referral-popup-copy-link-button"
              type="button"
              onClick={handleClick}
              className="absolute end-1 top-1 bottom-1 px-2.5 inline-flex items-center justify-center rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/10 active:bg-slate-300 dark:active:bg-white/15 transition-colors focus-visible:outline-blue-600"
            >
              <CopyIcon className="w-3.5 h-3.5" />
              <Text className="ms-1.5" scale="xs" weight="semibold">
                {flag
                  ? i18n._({
                      id: "PiH3UR",
                    })
                  : i18n._({
                      id: "he3ygx",
                    })}
              </Text>
            </button>
          </Stack>
          <ResponsiveGrid columns={3} gap={2} mt="3">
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
          </ResponsiveGrid>
          <SplitRow
            mt="3"
            pt="3"
            borderTop
            className="border-slate-200 dark:border-white/10"
            textSize="xs"
          >
            <div className="text-slate-500 dark:text-slate-400">
              <Trans
                id="_bZKOT"
                values={{
                  totalGBEarned,
                  friendsPurchased,
                }}
                components={{
                  0: <SemiboldSlateSpan />,
                  1: <SemiboldSlateSpan />,
                }}
              />
            </div>
            <button
              data-element-id="referral-popup-dismiss-button"
              type="button"
              onClick={onDismissForever}
              className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 font-medium focus-visible:outline-blue-600 transition-colors"
            >
              <Trans id="VbN7mk" />
            </button>
          </SplitRow>
        </Stack>
      </div>
    </Transition>
  );
}
