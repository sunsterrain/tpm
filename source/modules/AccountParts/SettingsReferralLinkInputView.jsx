import { CopyIcon } from "../icons/CopyIcon.jsx";
import * as React from "react";
import {
  AccountView4,
  ts,
  LabelView,
  MailIcon,
  AccountView3,
  AccountView2,
  GiftIcon,
  referralBonusHardCapGB,
} from "../Account.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { TextIsDisabledView } from "./TextIsDisabledView.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { SemiboldSlateSpan } from "../components/common/SemiboldSlateSpan.jsx";
export function SettingsReferralLinkInputView() {
  let encodeURIComponentResult,
    encodeURIComponentResult2,
    encodeURIComponentResult3,
    [flag, setFlag] = React.useState(true),
    [state, setState] = React.useState(null),
    [state2, setState2] = React.useState(null),
    [flag2, setFlag2] = React.useState(false),
    inputRef = React.useRef(null);
  React.useEffect(() => {
    let flag3 = false;
    (async () => {
      try {
        setFlag(true);
        setState(null);
        let response = await fetch("/api/cloud/me");
        if (response.status >= 400) {
          let value = await response.json().catch(() => ({}));
          flag3 ||
            setState(
              handleI18nMessage({
                i18n,
                message: value.userMessage,
              }) ||
                i18n._({
                  id: "fWsBTs",
                }),
            );
          return;
        }
        let data = await response.json();
        flag3 || setState2(data.referral);
      } catch (error) {
        console.error(error);
        flag3 ||
          setState(
            i18n._({
              id: "fWsBTs",
            }),
          );
      } finally {
        flag3 || setFlag(false);
      }
    })();
    return () => {
      flag3 = true;
    };
  }, []);
  if (flag)
    return (
      <div className="text-sm text-slate-500 dark:text-slate-400 py-4">
        <Trans id="Pwqkdw" />
      </div>
    );
  if (state || !state2)
    return (
      <div>
        <AccountView4 />
        <div className="text-sm text-red-600 dark:text-red-400 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20">
          {state ||
            i18n._({
              id: "fWsBTs",
            })}
        </div>
      </div>
    );
  let { link, friendsPurchased, totalGBEarned, recentReferrals } = state2,
    value2 =
      ((encodeURIComponentResult = encodeURIComponent(
        i18n._({
          id: "H9aPbU",
        }),
      )),
      (encodeURIComponentResult2 = encodeURIComponent(link)),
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
        await navigator.clipboard.writeText(link);
        setFlag2(true);
        ts("referral-link-copied", {
          source: "settings",
        });
        setTimeout(() => setFlag2(false), 2e3);
      } catch (error) {
        console.error("clipboard write failed", error);
        inputRef.current && inputRef.current.select();
      }
    };
  return (
    <div>
      <AccountView4 />
      <ResponsiveGrid columns={2} gap={3} mb="6">
        <LabelView
          label={i18n._({
            id: "z4ZWde",
          })}
          value={`${totalGBEarned} GB`}
        />
        <LabelView
          label={i18n._({
            id: "P4bhCz",
          })}
          value={friendsPurchased}
        />
      </ResponsiveGrid>
      <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
        <Trans id="GLkg7p" />
      </label>
      <Stack position="relative" mb="3">
        <input
          data-element-id="settings-referral-link-input"
          ref={inputRef}
          type="text"
          readOnly={true}
          value={link}
          onClick={(event) => event.target.select()}
          className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 dark:placeholder:text-slate-400 ps-4 pe-28 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl h-12 w-full font-mono truncate"
        />
        <button
          data-element-id="settings-referral-copy-button"
          type="button"
          onClick={handleClick}
          data-tooltip-id="global"
          data-tooltip-content={
            flag2
              ? i18n._({
                  id: "PiH3UR",
                })
              : i18n._({
                  id: "y1eoq1",
                })
          }
          className="absolute end-1.5 top-1.5 bottom-1.5 px-3 inline-flex items-center justify-center rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/10 active:bg-slate-300 dark:active:bg-white/15 transition-colors focus-visible:outline-blue-600"
        >
          <CopyIcon className="w-4 h-4" />
          <Text className="ms-2" scale="sm" weight="semibold">
            {flag2
              ? i18n._({
                  id: "PiH3UR",
                })
              : i18n._({
                  id: "he3ygx",
                })}
          </Text>
        </button>
      </Stack>
      <ResponsiveGrid columns={3} gap={2} mb="8">
        <TextIsDisabledView
          data-element-id="settings-referral-share-email-button"
          mode="auto"
          size="medium"
          className="h-11 gap-2"
          onClick={() => {
            ts("referral-link-shared", {
              channel: "email",
              source: "settings",
            });
            window.open(value2.email, "_blank", "noopener,noreferrer");
          }}
        >
          <MailIcon className="w-4 h-4" />
          <span>
            <Trans id="O3oNi5" />
          </span>
        </TextIsDisabledView>
        <TextIsDisabledView
          data-element-id="settings-referral-share-x-button"
          mode="auto"
          size="medium"
          className="h-11 gap-2"
          onClick={() => {
            ts("referral-link-shared", {
              channel: "x",
              source: "settings",
            });
            window.open(value2.x, "_blank", "noopener,noreferrer");
          }}
        >
          <AccountView3 className="w-4 h-4" />
          <span>
            <Trans id="0gv-T2" />
          </span>
        </TextIsDisabledView>
        <TextIsDisabledView
          data-element-id="settings-referral-share-linkedin-button"
          mode="auto"
          size="medium"
          className="h-11 gap-2"
          onClick={() => {
            ts("referral-link-shared", {
              channel: "linkedin",
              source: "settings",
            });
            window.open(value2.linkedin, "_blank", "noopener,noreferrer");
          }}
        >
          <AccountView2 className="w-4 h-4" />
          <span>
            <Trans id="gggTBm" />
          </span>
        </TextIsDisabledView>
      </ResponsiveGrid>
      {recentReferrals && recentReferrals.length ? (
        <div>
          <Heading
            level={4}
            scale="xs"
            weight="semibold"
            className="uppercase tracking-wide"
            tone="soft"
            mb="2"
          >
            <Trans id="MVQNt0" />
          </Heading>
          <ul className="divide-y divide-slate-200 dark:divide-white/10 border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden">
            {recentReferrals.map((recentReferral, index) => (
              <SplitRow
                as="li"
                px="4"
                py="3"
                className="bg-white dark:bg-zinc-900"
                key={index}
              >
                <Row gap="3" minZero>
                  <span className="w-8 h-8 rounded-full bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 flex items-center justify-center text-xs font-bold flex-shrink-0">
                    +0.5
                  </span>
                  <Text
                    scale="sm"
                    className="text-slate-700 dark:text-slate-200"
                    truncate
                  >
                    {recentReferral.maskedEmail}
                  </Text>
                </Row>
                <Text scale="xs" tone="soft" className="ms-2 flex-shrink-0">
                  {recentReferral.createdAt
                    ? new Date(recentReferral.createdAt).toLocaleDateString()
                    : ""}
                </Text>
              </SplitRow>
            ))}
          </ul>
        </div>
      ) : (
        <Stack
          rounded="2xl"
          bordered
          className="border-dashed border-slate-300 dark:border-white/10"
          px="6"
          py="8"
          textAlign="center"
        >
          <div className="mx-auto w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-slate-500 flex items-center justify-center mb-3">
            <GiftIcon width="20px" height="20px" />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-sm mx-auto">
            <Trans id="PWOdIg" />
          </p>
        </Stack>
      )}
      <Stack
        mt="6"
        pt="4"
        borderTop
        className="border-slate-200 dark:border-white/10"
      >
        <Heading
          level={4}
          scale="xs"
          weight="semibold"
          className="uppercase tracking-wide"
          tone="soft"
          mb="2"
        >
          <Trans id="4Y5H-g" />
        </Heading>
        <ul className="text-xs text-slate-500 dark:text-slate-400 space-y-1.5 list-disc ps-5">
          <li>
            <Trans
              id="IhPzAI"
              values={{
                REFERRAL_BONUS_HARD_CAP_GB: referralBonusHardCapGB,
              }}
              components={{
                0: <SemiboldSlateSpan />,
              }}
            />
          </li>
          <li>
            <Trans id="B7Vt1l" />
          </li>
        </ul>
      </Stack>
    </div>
  );
}
