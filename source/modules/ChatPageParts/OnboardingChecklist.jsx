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
    [u, m] = React.useState(false),
    [x] = SidebarThemeHook(FOLLOW_APP_THEME),
    p = !!cloudTokenPayload?.user,
    [b, j] = React.useState(false),
    v = useIsFirstRender(),
    w = Math.round(new Date("2024-09-03").getTime() / 1e3),
    y = [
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
          sentFirstMessage || (cloudTokenPayload && cloudTokenPayload.iat < w),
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
        value: p,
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
  y.sort((e, t) => (e.value && !t.value ? -1 : !e.value && t.value ? 1 : 0));
  let k = y.length + 1,
    N = 1 + y.filter((e) => e.value).length;
  React.useEffect(() => {
    if (!v) {
      j(true);
      setTimeout(() => {
        j(false);
      }, 4e3);
    }
  }, [N]);
  let C = Math.round((100 * N) / k),
    _ = x === FOLLOW_APP_THEME;
  return dismissedOnboarding ? null : C >= 100 ? (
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
          <a
            data-element-id="onboarding-checklist-docs-link"
            href="https://docs.typingmind.com"
            target="_blank"
            type="submit"
            className="flex justify-center items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
          >
            <span>
              <Trans id="NgeSlx" />
            </span>
            ↗
          </a>
          <button
            data-element-id="onboarding-checklist-dismiss-button"
            onClick={() => setDismissedOnboarding(true)}
            type="submit"
            className="cursor-default flex justify-center items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
          >
            <span>
              <Trans id="JmZ_-d" />
            </span>
          </button>
        </div>
      </div>
    </div>
  ) : (
    <div className="p-2">
      <div
        className={joinClassNames5(
          u ? "px-4 py-2" : "p-4",
          "rounded-xl p-4 space-y-4",
          _
            ? "text-slate-900 dark:text-white bg-slate-200 dark:bg-[--workspace-color]"
            : "text-white bg-[--workspace-color]",
        )}
      >
        {u ? null : (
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
                onClick={() => m(!u)}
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
        <div className="flex items-center justify-center gap-2">
          <div
            className={joinClassNames5(
              "rounded-full w-full h-2",
              _ ? "bg-slate-300 dark:bg-slate-950" : "bg-slate-950",
            )}
          >
            <div
              style={{
                width: `${C}%`,
              }}
              className="bg-green-600 rounded-full h-2 transition-all duration-[4000ms]"
            >
              {b ? (
                <div className="flex items-center justify-center w-full h-0">
                  <ConfettiExplosion zIndex="1000" />
                </div>
              ) : null}
            </div>
          </div>
          {u ? (
            <SidebarThemedIconButton
              data-element-id="onboarding-checklist-expand-button"
              onClick={() => m(!u)}
              icon={MermaidView_WidthHeightView}
              size="small"
              aria-label={i18n._({
                id: "1A3EXy",
              })}
              className="cursor-default"
            />
          ) : null}
        </div>
        {u ? null : (
          <div>
            {y.map((e, t) => (
              <button
                data-element-id="onboarding-checklist-step-button"
                data-element-key={e.id}
                className="group cursor-default justify-start items-start gap-2 inline-flex w-full rounded-full transition focus:outline-0 text-start"
                disabled={e.value}
                onClick={e.action}
                key={e.id}
              >
                <span className="self-stretch pb-0.5 flex-col justify-start items-center gap-0.5 inline-flex">
                  <span
                    className={joinClassNames5(
                      "h-[22px] p-1 rounded-full justify-start items-center inline-flex transition-colors",
                      e.value
                        ? "bg-green-600"
                        : _
                          ? "bg-slate-300 dark:bg-slate-950"
                          : "bg-slate-950",
                    )}
                  >
                    <CheckIcon
                      className={joinClassNames5(
                        "w-3.5 h-3.5",
                        e.value
                          ? "text-white"
                          : _
                            ? "text-slate-900 dark:text-white"
                            : "text-slate-950",
                      )}
                      aria-label={
                        e.value
                          ? i18n._({
                              id: "qqWcBV",
                            })
                          : i18n._({
                              id: "tHgS4B",
                            })
                      }
                    />
                  </span>
                  {t === y.length - 1 ? null : (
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
                    t === y.length - 1 ? "" : "pb-5",
                    "transition-colors group-hover:opacity-65 text-sm font-normal leading-5",
                    _ ? "text-slate-900 dark:text-white" : "text-white",
                  )}
                >
                  <Trans
                    id="J_hVSQ"
                    values={{
                      0: e.name,
                    }}
                  />
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
