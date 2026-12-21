import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import {
  useSentFirstMessage,
  useDismissedOnboarding,
  joinClassNames5,
  ConfettiExplosion,
} from "../ChatPage.jsx";
import { ExpandDiagonalIcon as MermaidView_WidthHeightView } from "../MermaidView.jsx";
import { CollapseDiagonalIcon } from "../chat/AttachmentAndImageViewer.jsx";
import { SidebarThemedIconButton } from "../ui/SidebarIconButton.jsx";
import { isWideViewport } from "../ChatUtilities.jsx";
import { useIsFirstRender } from "../ui/InteractionHooks.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { SidebarThemeHook } from "../state/SidebarThemeHook.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { ProviderSettingsHook } from "../providers/ProviderSettingsHook.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as React from "react";
import { OnboardingChecklistDocsLink } from "../components/links/OnboardingChecklistDocsLink.jsx";
import { OnboardingChecklistDismissButton } from "../components/buttons/OnboardingChecklistDismissButton.jsx";
import { RowCentered2 } from "../components/layout/Row.jsx";
import { OnboardingChecklistStepButton } from "../components/buttons/OnboardingChecklistStepButton.jsx";
export function OnboardingChecklist({
  setOpenAPIKeysPopup,
  setOpenCloudLoginPopup,
  setOpenBuy,
  licenseVerified,
  setSidebarOpen,
}) {
  let { hasValidActiveProvider } = ProviderSettingsHook(),
    [sentFirstMessage, setSentFirstMessage] = useSentFirstMessage(false),
    [dismissedOnboarding, setDismissedOnboarding] =
      useDismissedOnboarding(false),
    { cloudTokenPayload } = useHostedUser(),
    [flag, setFlag] = React.useState(false),
    [value] = SidebarThemeHook(FOLLOW_APP_THEME),
    isMissing = !!cloudTokenPayload?.user,
    [flag2, setFlag2] = React.useState(false),
    isFirstRender = useIsFirstRender(),
    value2 = Math.round(new Date("2024-09-03").getTime() / 1e3),
    items = [
      {
        id: "API_KEY",
        value: hasValidActiveProvider,
        name: i18n._({
          id: "Eki_-i",
        }),
        action: () => setOpenAPIKeysPopup(true),
      },
      {
        id: "FIRST_MESSAGE",
        value:
          sentFirstMessage ||
          (cloudTokenPayload && cloudTokenPayload.iat < value2),
        name: i18n._({
          id: "QEQlnV",
        }),
        action: () => {
          isWideViewport() || setSidebarOpen(false);
          setTimeout(() => {
            window.document.querySelector("#chat-input-textbox")?.focus();
          }, 500);
        },
      },
      {
        id: "LOGIN",
        value: isMissing,
        name: i18n._({
          id: "UjFbj1",
        }),
        action: () => setOpenCloudLoginPopup(true),
      },
      {
        id: "LICENSE_KEY",
        value: false !== licenseVerified,
        name: i18n._({
          id: "FKZXRo",
        }),
        action: () => setOpenBuy(true),
      },
    ];
  items.sort((left, right) =>
    left.value && !right.value ? -1 : !left.value && right.value ? 1 : 0,
  );
  let amount = items.length + 1,
    amount2 = 1 + items.filter((item) => item.value).length;
  React.useEffect(() => {
    if (!isFirstRender) {
      setFlag2(true);
      setTimeout(() => {
        setFlag2(false);
      }, 4e3);
    }
  }, [amount2]);
  let value3 = Math.round((100 * amount2) / amount),
    _ = value === FOLLOW_APP_THEME;
  return dismissedOnboarding ? null : value3 >= 100 ? (
    <div className="p-2">
      <div
        className={joinClassNames5(
          "rounded-xl p-4 space-y-4",
          _
            ? "text-slate-900 dark:text-white bg-slate-200 dark:bg-[--workspace-color]"
            : "text-white bg-[--workspace-color]",
        )}
      >
        <div className="flex flex-col items-center justify-start gap-2">
          <span className="rounded-full h-12 w-12 flex items-center justify-center bg-green-500">
            <CheckIcon className="w-8 h-8 text-white" />
          </span>
          <span className="text-base font-bold">
            <Trans id="Ooe1lZ" />
          </span>
        </div>
        <div
          className={joinClassNames5(
            "text-sm text-center my-2",
            _ ? "text-slate-600 dark:text-slate-400" : "text-slate-400",
          )}
        >
          <Trans id="pcGj5q" />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <OnboardingChecklistDocsLink
            href="https://docs.typingmind.com"
            target="_blank"
            type="submit"
          >
            <span>
              <Trans id="NgeSlx" />
            </span>
            ↗
          </OnboardingChecklistDocsLink>
          <OnboardingChecklistDismissButton
            onClick={() => setDismissedOnboarding(true)}
            type="submit"
          >
            <span>
              <Trans id="JmZ_-d" />
            </span>
          </OnboardingChecklistDismissButton>
        </div>
      </div>
    </div>
  ) : (
    <div className="p-2">
      <div
        className={joinClassNames5(
          flag ? "px-4 py-2" : "p-4",
          "rounded-xl p-4 space-y-4",
          _
            ? "text-slate-900 dark:text-white bg-slate-200 dark:bg-[--workspace-color]"
            : "text-white bg-[--workspace-color]",
        )}
      >
        {flag ? null : (
          <div className="w-full justify-between items-start gap-1 inline-flex overflow-visible">
            <div className="flex items-center justify-start gap-2 flex-shrink min-w-0">
              <div className="text-3xl flex-shrink-0">👋</div>
              <div className="w-full space-y-1 min-w-0">
                <div
                  className={joinClassNames5(
                    "text-sm font-semibold leading-5 truncate",
                    _ ? "text-slate-900 dark:text-white" : "text-white",
                  )}
                >
                  <Trans id="goIoni" />
                </div>
                <div
                  className={joinClassNames5(
                    "text-xs font-normal leading-4 truncate",
                    _ ? "text-slate-600 dark:text-slate-400" : "text-slate-400",
                  )}
                >
                  <Trans id="EYsqrj" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-x-0.5 flex-shrink-0 overflow-visible">
              <SidebarThemedIconButton
                data-element-id="onboarding-checklist-minimize-button"
                onClick={() => setFlag(!flag)}
                icon={CollapseDiagonalIcon}
                size="small"
                aria-label={i18n._({
                  id: "3TSz9S",
                })}
              />
              <ConfirmationButton
                data-element-id="onboarding-checklist-close-button"
                aria-label={i18n._({
                  id: "gmid3w",
                })}
                onConfirmed={() => setDismissedOnboarding(true)}
                className={joinClassNames5(
                  "p-2 md:p-1 rounded-lg md:rounded-md justify-center items-center inline-flex cursor-default focus-visible:outline-blue-600 transition-colors text-sm",
                  _
                    ? "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/20 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-500"
                    : "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400",
                )}
              >
                <CloseIcon className="w-5 h-5 md:w-4 md:h-4" />
              </ConfirmationButton>
            </div>
          </div>
        )}
        <RowCentered2>
          <div
            className={joinClassNames5(
              "rounded-full w-full h-2",
              _ ? "bg-slate-300 dark:bg-slate-950" : "bg-slate-950",
            )}
          >
            <div
              style={{
                width: `${value3}%`,
              }}
              className="bg-green-600 rounded-full h-2 transition-all duration-[4000ms]"
            >
              {flag2 ? (
                <div className="flex items-center justify-center w-full h-0">
                  <ConfettiExplosion zIndex="1000" />
                </div>
              ) : null}
            </div>
          </div>
          {flag ? (
            <SidebarThemedIconButton
              data-element-id="onboarding-checklist-expand-button"
              onClick={() => setFlag(!flag)}
              icon={MermaidView_WidthHeightView}
              size="small"
              aria-label={i18n._({
                id: "1A3EXy",
              })}
              className="cursor-default"
            />
          ) : null}
        </RowCentered2>
        {flag ? null : (
          <div>
            {items.map((item, index) => (
              <OnboardingChecklistStepButton
                data-element-key={item.id}
                disabled={item.value}
                onClick={item.action}
                key={item.id}
              >
                <span className="self-stretch pb-0.5 flex-col justify-start items-center gap-0.5 inline-flex">
                  <span
                    className={joinClassNames5(
                      "h-[22px] p-1 rounded-full justify-start items-center inline-flex transition-colors",
                      item.value
                        ? "bg-green-600"
                        : _
                          ? "bg-slate-300 dark:bg-slate-950"
                          : "bg-slate-950",
                    )}
                  >
                    <CheckIcon
                      className={joinClassNames5(
                        "w-3.5 h-3.5",
                        item.value
                          ? "text-white"
                          : _
                            ? "text-slate-900 dark:text-white"
                            : "text-slate-950",
                      )}
                      aria-label={
                        item.value
                          ? i18n._({
                              id: "qqWcBV",
                            })
                          : i18n._({
                              id: "tHgS4B",
                            })
                      }
                    />
                  </span>
                  {index === items.length - 1 ? null : (
                    <span
                      className={joinClassNames5(
                        "w-px min-h-[14px] flex-grow origin-top-left",
                        _ ? "bg-slate-400 dark:bg-slate-600" : "bg-slate-600",
                      )}
                    />
                  )}
                </span>
                <span
                  className={joinClassNames5(
                    index === items.length - 1 ? "" : "pb-5",
                    "transition-colors group-hover:opacity-65 text-sm font-normal leading-5",
                    _ ? "text-slate-900 dark:text-white" : "text-white",
                  )}
                >
                  <Trans
                    id="J_hVSQ"
                    values={{
                      0: item.name,
                    }}
                  />
                </span>
              </OnboardingChecklistStepButton>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
