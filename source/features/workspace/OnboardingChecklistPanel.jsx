import { Stack } from "../../shared/ui/Stack.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import {
  OnboardingWelcome,
  OnboardingWelcomeRow,
  ChecklistProgressFill,
  OnboardingChecklistStepButton,
  CompletedText,
} from "./OnboardingChecklistElements.jsx";
import { Trans } from "@lingui/react";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { SidebarThemedIconButton } from "../settings/ui/SidebarIconButton.jsx";
import { CollapseDiagonalIcon } from "../../shared/icons/CollapseDiagonalIcon.jsx";
import { i18n } from "@lingui/core";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import ConfettiExplosion from "react-confetti-explosion";
import { ExpandDiagonalIcon } from "../../shared/icons/ExpandDiagonalIcon.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";

export function OnboardingChecklistPanel({
  isCollapsed,
  followsAppTheme,
  setIsCollapsed,
  setDismissedOnboarding,
  completedPercent,
  hasJustCompleted,
  checklistItems,
}) {
  return (
    <Stack padding="2">
      <div
        className={joinClassNames(
          isCollapsed ? "px-4 py-2" : "p-4",
          "rounded-xl p-4 space-y-4",
          followsAppTheme
            ? "text-slate-900 dark:text-white bg-slate-200 dark:bg-[--workspace-color]"
            : "text-white bg-[--workspace-color]",
        )}
      >
        {isCollapsed ? null : (
          <OnboardingWelcome>
            <OnboardingWelcomeRow>
              <div className="text-3xl flex-shrink-0">👋</div>
              <Stack fullWidth space="1" minZero>
                <div
                  className={joinClassNames(
                    "text-sm font-semibold leading-5 truncate",
                    followsAppTheme ? "text-slate-900 dark:text-white" : "text-white",
                  )}
                >
                  <Trans id="goIoni" /* Welcome to TypingMind! */ />
                </div>
                <div
                  className={joinClassNames(
                    "text-xs font-normal leading-4 truncate",
                    followsAppTheme ? "text-slate-600 dark:text-slate-400" : "text-slate-400",
                  )}
                >
                  <Trans id="EYsqrj" /* Start your journey here */ />
                </div>
              </Stack>
            </OnboardingWelcomeRow>
            <CenteredRow gapX="0.5" shrinkNone className="overflow-visible">
              <SidebarThemedIconButton
                data-element-id="onboarding-checklist-minimize-button"
                onClick={() => setIsCollapsed(!isCollapsed)}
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
                  followsAppTheme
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
              followsAppTheme ? "bg-slate-300 dark:bg-slate-950" : "bg-slate-950",
            )}
          >
            <ChecklistProgressFill
              style={{
                width: `${completedPercent}%`,
              }}
            >
              {hasJustCompleted ? (
                <CenteredRow fullWidth className="h-0">
                  <ConfettiExplosion zIndex="1000" />
                </CenteredRow>
              ) : null}
            </ChecklistProgressFill>
          </div>
          {isCollapsed ? (
            <SidebarThemedIconButton
              data-element-id="onboarding-checklist-expand-button"
              onClick={() => setIsCollapsed(!isCollapsed)}
              icon={ExpandDiagonalIcon}
              size="small"
              aria-label={i18n._({
                id: "1A3EXy" /* Expand */,
              })}
              className="cursor-default"
            />
          ) : null}
        </CenteredRow>
        {isCollapsed ? null : (
          <div>
            {checklistItems.map((item, index) => (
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
                        : followsAppTheme
                          ? "bg-slate-300 dark:bg-slate-950"
                          : "bg-slate-950",
                    )}
                  >
                    <CheckIcon
                      className={joinClassNames(
                        "w-3.5 h-3.5",
                        item.value
                          ? "text-white"
                          : followsAppTheme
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
                  {index === checklistItems.length - 1 ? null : (
                    <span
                      className={joinClassNames(
                        "w-px min-h-[14px] flex-grow origin-top-left",
                        followsAppTheme ? "bg-slate-400 dark:bg-slate-600" : "bg-slate-600",
                      )}
                    />
                  )}
                </CompletedText>
                <span
                  className={joinClassNames(
                    index === checklistItems.length - 1 ? "" : "pb-5",
                    "transition-colors group-hover:opacity-65 text-sm font-normal leading-5",
                    followsAppTheme ? "text-slate-900 dark:text-white" : "text-white",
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
