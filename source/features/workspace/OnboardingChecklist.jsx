import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import {
  useSentFirstMessage,
  useDismissedOnboarding,
} from "../account/accountPreferences.js";
import ConfettiExplosion from "react-confetti-explosion";
import { ExpandDiagonalIcon } from "../../shared/ui/CodeBlock.jsx";
import { CollapseDiagonalIcon } from "../attachments/AttachmentAndImageViewer.jsx";
import { SidebarThemedIconButton } from "../../shared/ui/SidebarIconButton.jsx";
import { isWideViewport } from "../../shared/utils/browser.js";
import { useIsFirstRender } from "../../shared/hooks/InteractionHooks.js";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.js";
import { useResolvedSidebarTheme } from "../settings/useResolvedSidebarTheme.js";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useProviders } from "../providers/useProviders.js";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { RoundIconSlot } from "../../shared/ui/text/RoundIconSlot.jsx";
import { SmallPrimaryButton } from "../../shared/ui/buttons/SmallPrimaryButton.jsx";
import {
  ChecklistProgressFill,
  CompletedText,
  OnboardingChecklistDocsLink,
  OnboardingChecklistStepButton,
  OnboardingWelcome,
  OnboardingWelcomeRow,
} from "./OnboardingChecklistElements.jsx";

export function OnboardingChecklist({
  setOpenAPIKeysPopup,
  setOpenCloudLoginPopup,
  setOpenBuy,
  licenseVerified,
  setSidebarOpen,
}) {
  const { hasValidActiveProvider } = useProviders();
  const [sentFirstMessage, setSentFirstMessage] = useSentFirstMessage(false);
  const [dismissedOnboarding, setDismissedOnboarding] =
    useDismissedOnboarding(false);
  const { cloudTokenPayload } = useHostedUser();
  const [showSidebarThemedIconButton, setShowSidebarThemedIconButton] =
    useState(false);
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const isMissing = !!cloudTokenPayload?.user;
  const [showCenteredRow, setShowCenteredRow] = useState(false);
  const isFirstRender = useIsFirstRender();
  const iat = Math.round(new Date("2024-09-03").getTime() / 1e3);
  const items = [
    {
      id: "API_KEY",
      value: hasValidActiveProvider,
      name: i18n._({
        id: "Eki_-i" /* Enter API key to chat */,
      }),
      action: () => setOpenAPIKeysPopup(true),
    },
    {
      id: "FIRST_MESSAGE",
      value:
        sentFirstMessage || (cloudTokenPayload && cloudTokenPayload.iat < iat),
      name: i18n._({
        id: "QEQlnV" /* Send your first message */,
      }),
      action: () => {
        if (!isWideViewport()) {
          setSidebarOpen(false);
        }
        setTimeout(() => {
          window.document.querySelector("#chat-input-textbox")?.focus();
        }, 500);
      },
    },
    {
      id: "LOGIN",
      value: isMissing,
      name: i18n._({
        id: "UjFbj1" /* Login to sync your data */,
      }),
      action: () => setOpenCloudLoginPopup(true),
    },
    {
      id: "LICENSE_KEY",
      value: licenseVerified !== false,
      name: i18n._({
        id: "FKZXRo" /* Unlock all premium features */,
      }),
      action: () => setOpenBuy(true),
    },
  ];
  items.sort((left, right) =>
    left.value && !right.value ? -1 : !left.value && right.value ? 1 : 0,
  );
  const amount = items.length + 1;
  const completedCount = 1 + items.filter((item) => item.value).length;
  useEffect(() => {
    if (!isFirstRender) {
      setShowCenteredRow(true);
      setTimeout(() => {
        setShowCenteredRow(false);
      }, 4e3);
    }
  }, [completedCount]);
  const completedPercent = Math.round((100 * completedCount) / amount);
  const _ = resolvedSidebarTheme === FOLLOW_APP_THEME;
  if (dismissedOnboarding) return null;
  if (completedPercent >= 100) {
    return (
      <Stack padding="2">
        <div
          className={joinClassNames(
            "rounded-xl p-4 space-y-4",
            _
              ? "text-slate-900 dark:text-white bg-slate-200 dark:bg-[--workspace-color]"
              : "text-white bg-[--workspace-color]",
          )}
        >
          <Column align="center" justify="start" gap="2">
            <RoundIconSlot box="12" fill="green">
              <CheckIcon className="w-8 h-8 text-white" />
            </RoundIconSlot>
            <Text scale="base" weight="bold">
              <Trans id="Ooe1lZ" /* Great job! You are now all set! */ />
            </Text>
          </Column>
          <div
            className={joinClassNames(
              "text-sm text-center my-2",
              _ ? "text-slate-600 dark:text-slate-400" : "text-slate-400",
            )}
          >
            <Trans
              id="pcGj5q" /* Read our documentations to explore more awesome features of TypingMind, or click "Finish"... */
            />
          </div>
          <ResponsiveGrid columns={2} gap={2} mt="4">
            <OnboardingChecklistDocsLink
              data-element-id="onboarding-checklist-docs-link"
              href="https://docs.typingmind.com"
              target="_blank"
              type="submit"
            >
              <span>
                <Trans id="NgeSlx" /* Learn More */ />
              </span>
              ↗
            </OnboardingChecklistDocsLink>
            <SmallPrimaryButton
              data-element-id="onboarding-checklist-dismiss-button"
              onClick={() => setDismissedOnboarding(true)}
              type="submit"
              padding="compact"
              cursor="default"
            >
              <span>
                <Trans id="JmZ_-d" /* Finish */ />
              </span>
            </SmallPrimaryButton>
          </ResponsiveGrid>
        </div>
      </Stack>
    );
  }
  return (
    <Stack padding="2">
      <div
        className={joinClassNames(
          showSidebarThemedIconButton ? "px-4 py-2" : "p-4",
          "rounded-xl p-4 space-y-4",
          _
            ? "text-slate-900 dark:text-white bg-slate-200 dark:bg-[--workspace-color]"
            : "text-white bg-[--workspace-color]",
        )}
      >
        {showSidebarThemedIconButton ? null : (
          <OnboardingWelcome>
            <OnboardingWelcomeRow>
              <div className="text-3xl flex-shrink-0">👋</div>
              <Stack fullWidth space="1" minZero>
                <div
                  className={joinClassNames(
                    "text-sm font-semibold leading-5 truncate",
                    _ ? "text-slate-900 dark:text-white" : "text-white",
                  )}
                >
                  <Trans id="goIoni" /* Welcome to TypingMind! */ />
                </div>
                <div
                  className={joinClassNames(
                    "text-xs font-normal leading-4 truncate",
                    _ ? "text-slate-600 dark:text-slate-400" : "text-slate-400",
                  )}
                >
                  <Trans id="EYsqrj" /* Start your journey here */ />
                </div>
              </Stack>
            </OnboardingWelcomeRow>
            <CenteredRow gapX="0.5" shrinkNone className="overflow-visible">
              <SidebarThemedIconButton
                data-element-id="onboarding-checklist-minimize-button"
                onClick={() =>
                  setShowSidebarThemedIconButton(!showSidebarThemedIconButton)
                }
                icon={CollapseDiagonalIcon}
                size="small"
                aria-label={i18n._({
                  id: "3TSz9S" /* Minimize */,
                })}
              />
              <ConfirmationButton
                data-element-id="onboarding-checklist-close-button"
                aria-label={i18n._({
                  id: "gmid3w" /* Close the onboarding checklist */,
                })}
                onConfirmed={() => setDismissedOnboarding(true)}
                className={joinClassNames(
                  "p-2 md:p-1 rounded-lg md:rounded-md justify-center items-center inline-flex cursor-default focus-visible:outline-blue-600 transition-colors text-sm",
                  _
                    ? "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/20 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-500"
                    : "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400",
                )}
              >
                <CloseIcon className="w-5 h-5 md:w-4 md:h-4" />
              </ConfirmationButton>
            </CenteredRow>
          </OnboardingWelcome>
        )}
        <CenteredRow gap="2">
          <div
            className={joinClassNames(
              "rounded-full w-full h-2",
              _ ? "bg-slate-300 dark:bg-slate-950" : "bg-slate-950",
            )}
          >
            <ChecklistProgressFill
              style={{
                width: `${completedPercent}%`,
              }}
            >
              {showCenteredRow ? (
                <CenteredRow fullWidth className="h-0">
                  <ConfettiExplosion zIndex="1000" />
                </CenteredRow>
              ) : null}
            </ChecklistProgressFill>
          </div>
          {showSidebarThemedIconButton ? (
            <SidebarThemedIconButton
              data-element-id="onboarding-checklist-expand-button"
              onClick={() =>
                setShowSidebarThemedIconButton(!showSidebarThemedIconButton)
              }
              icon={ExpandDiagonalIcon}
              size="small"
              aria-label={i18n._({
                id: "1A3EXy" /* Expand */,
              })}
              className="cursor-default"
            />
          ) : null}
        </CenteredRow>
        {showSidebarThemedIconButton ? null : (
          <div>
            {items.map((item, index) => (
              <OnboardingChecklistStepButton
                data-element-id="onboarding-checklist-step-button"
                data-element-key={item.id}
                disabled={item.value}
                onClick={item.action}
                key={item.id}
              >
                <CompletedText>
                  <span
                    className={joinClassNames(
                      "h-[22px] p-1 rounded-full justify-start items-center inline-flex transition-colors",
                      item.value
                        ? "bg-green-600"
                        : _
                          ? "bg-slate-300 dark:bg-slate-950"
                          : "bg-slate-950",
                    )}
                  >
                    <CheckIcon
                      className={joinClassNames(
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
                              id: "qqWcBV" /* Completed */,
                            })
                          : i18n._({
                              id: "tHgS4B" /* Not completed yet */,
                            })
                      }
                    />
                  </span>
                  {index === items.length - 1 ? null : (
                    <span
                      className={joinClassNames(
                        "w-px min-h-[14px] flex-grow origin-top-left",
                        _ ? "bg-slate-400 dark:bg-slate-600" : "bg-slate-600",
                      )}
                    />
                  )}
                </CompletedText>
                <span
                  className={joinClassNames(
                    index === items.length - 1 ? "" : "pb-5",
                    "transition-colors group-hover:opacity-65 text-sm font-normal leading-5",
                    _ ? "text-slate-900 dark:text-white" : "text-white",
                  )}
                >
                  <Trans
                    id="J_hVSQ"
                    /* {0} */ values={{
                      0: item.name,
                    }}
                  />
                </span>
              </OnboardingChecklistStepButton>
            ))}
          </div>
        )}
      </div>
    </Stack>
  );
}
