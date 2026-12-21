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
import { SettingsReferralLinkInput } from "../components/forms/SettingsReferralLinkInput.jsx";
import { SettingsReferralCopyButton } from "../components/buttons/SettingsReferralCopyButton.jsx";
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
      <div className="grid grid-cols-2 gap-3 mb-6">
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
      </div>
      <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
        <Trans id="GLkg7p" />
      </label>
      <div className="relative mb-3">
        <SettingsReferralLinkInput
          ref={inputRef}
          type="text"
          readOnly={true}
          value={link}
          onClick={(event) => event.target.select()}
        />
        <SettingsReferralCopyButton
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
        >
          <CopyIcon className="w-4 h-4" />
          <span className="ms-2 text-sm font-semibold">
            {flag2
              ? i18n._({
                  id: "PiH3UR",
                })
              : i18n._({
                  id: "he3ygx",
                })}
          </span>
        </SettingsReferralCopyButton>
      </div>
      <div className="grid grid-cols-3 gap-2 mb-8">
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
      </div>
      {recentReferrals && recentReferrals.length ? (
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
            <Trans id="MVQNt0" />
          </h4>
          <ul className="divide-y divide-slate-200 dark:divide-white/10 border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden">
            {recentReferrals.map((recentReferral, index) => (
              <li
                className="flex items-center justify-between px-4 py-3 bg-white dark:bg-zinc-900"
                key={index}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-8 h-8 rounded-full bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 flex items-center justify-center text-xs font-bold flex-shrink-0">
                    +0.5
                  </span>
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
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-white/10 px-6 py-8 text-center">
          <div className="mx-auto w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-slate-500 flex items-center justify-center mb-3">
            <GiftIcon width="20px" height="20px" />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-sm mx-auto">
            <Trans id="PWOdIg" />
          </p>
        </div>
      )}
      <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/10">
        <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
          <Trans id="4Y5H-g" />
        </h4>
        <ul className="text-xs text-slate-500 dark:text-slate-400 space-y-1.5 list-disc ps-5">
          <li>
            <Trans
              id="IhPzAI"
              values={{
                REFERRAL_BONUS_HARD_CAP_GB: referralBonusHardCapGB,
              }}
              components={{
                0: (
                  <span className="font-semibold text-slate-700 dark:text-slate-200" />
                ),
              }}
            />
          </li>
          <li>
            <Trans id="B7Vt1l" />
          </li>
        </ul>
      </div>
    </div>
  );
}
