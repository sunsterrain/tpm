import { OnboardingStepsArea } from "./OnboardingChecklistPanelElements.jsx";
import { OnboardingPanelFrame } from "./OnboardingChecklistPanelElements.jsx";
import { OnboardingProgressTrack } from "./OnboardingChecklistPanelElements.jsx";
import { OnboardingDismissButton } from "./OnboardingChecklistPanelElements.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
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
import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import ConfettiExplosion from "react-confetti-explosion";
import { ExpandDiagonalIcon } from "../../shared/icons/ExpandDiagonalIcon.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";

function getStepLook({ isDone, followsAppTheme }) {
  if (isDone) return { circle: "bg-green-600", tick: "text-white" };
  return followsAppTheme
    ? { circle: "bg-slate-300 dark:bg-slate-950", tick: "text-slate-900 dark:text-white" }
    : { circle: "bg-slate-950", tick: "text-slate-950" };
}

/** Tick in a circle, green when the step is done. */
function OnboardingStepMark({ isDone, followsAppTheme, label }) {
  const look = getStepLook({ isDone, followsAppTheme });
  return (
    <Text
      layout="inlineRow"
      rounded="full"
      padding="1"
      transition="colors"
      h="22px"
      justify="start"
      className={look.circle}
    >
      <CheckIcon size="3.5" className={look.tick} aria-label={label} />
    </Text>
  );
}

// Welcome text with the minimise and close buttons
function OnboardingChecklistHeader({ followsAppTheme, onMinimize, onDismiss }) {
  return (
    <OnboardingWelcome>
      <OnboardingWelcomeRow>
        <Box textSize="3xl" shrinkNone>
          👋
        </Box>
        <Stack fullWidth space="1" minZero>
          <Box
            textSize="sm"
            weight="semibold"
            truncate
            leading="5"
            tone={followsAppTheme ? "strong" : "white"}
          >
            <Trans id="goIoni" /* Welcome to TypingMind! */ />
          </Box>
          <Box
            textSize="xs"
            weight="normal"
            truncate
            leading="4"
            tone={followsAppTheme ? "body" : "slate-400"}
          >
            <Trans id="EYsqrj" /* Start your journey here */ />
          </Box>
        </Stack>
      </OnboardingWelcomeRow>
      <CenteredRow gapX="0.5" shrinkNone overflow="visible">
        <SidebarThemedIconButton
          data-element-id="onboarding-checklist-minimize-button"
          onClick={onMinimize}
          icon={CollapseDiagonalIcon}
          size="small"
          aria-label={i18n._({
            id: "3TSz9S" /* Minimize */,
          })}
        />
        <OnboardingDismissButton
          data-element-id="onboarding-checklist-close-button"
          aria-label={i18n._({
            id: "gmid3w" /* Close the onboarding checklist */,
          })}
          onConfirmed={onDismiss}
          followsAppTheme={followsAppTheme}
        >
          <CloseIcon size="5" sizeMd="4" />
        </OnboardingDismissButton>
      </CenteredRow>
    </OnboardingWelcome>
  );
}

function OnboardingChecklistStep({ item, isLast, followsAppTheme }) {
  return (
    <OnboardingChecklistStepButton
      data-element-id="onboarding-checklist-step-button"
      data-element-key={item.id}
      disabled={item.value}
      onClick={item.action}
    >
      <CompletedText>
        <OnboardingStepMark
          isDone={item.value}
          followsAppTheme={followsAppTheme}
          label={
            item.value
              ? i18n._({
                  id: "qqWcBV" /* Completed */,
                })
              : i18n._({
                  id: "tHgS4B" /* Not completed yet */,
                })
          }
        />
        {isLast ? null : <OnboardingProgressTrack followsAppTheme={followsAppTheme} />}
      </CompletedText>
      <Text
        scale="sm"
        weight="normal"
        transition="colors"
        leading="5"
        pb={isLast ? undefined : "5"}
        tone={followsAppTheme ? "strong" : "white"}
        className="group-hover:opacity-65"
      >
        <Trans
          id="J_hVSQ"
          /* {0} */ values={{
            0: item.name,
          }}
        />
      </Text>
    </OnboardingChecklistStepButton>
  );
}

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
      <OnboardingPanelFrame isCollapsed={isCollapsed} followsAppTheme={followsAppTheme}>
        {isCollapsed ? null : (
          <OnboardingChecklistHeader
            followsAppTheme={followsAppTheme}
            onMinimize={() => setIsCollapsed(!isCollapsed)}
            onDismiss={() => setDismissedOnboarding(true)}
          />
        )}
        <CenteredRow gap="2">
          <OnboardingStepsArea followsAppTheme={followsAppTheme}>
            <ChecklistProgressFill
              style={{
                width: `${completedPercent}%`,
              }}
            >
              {hasJustCompleted ? (
                <CenteredRow fullWidth h="0">
                  <ConfettiExplosion zIndex="1000" />
                </CenteredRow>
              ) : null}
            </ChecklistProgressFill>
          </OnboardingStepsArea>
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
              <OnboardingChecklistStep
                key={item.id}
                item={item}
                isLast={index === checklistItems.length - 1}
                followsAppTheme={followsAppTheme}
              />
            ))}
          </div>
        )}
      </OnboardingPanelFrame>
    </Stack>
  );
}
