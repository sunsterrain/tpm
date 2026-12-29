import { OnboardingStepsArea } from "./OnboardingChecklistPanelElements.tsx";
import { OnboardingPanelFrame } from "./OnboardingChecklistPanelElements.tsx";
import { OnboardingProgressTrack } from "./OnboardingChecklistPanelElements.tsx";
import { OnboardingDismissButton } from "./OnboardingChecklistPanelElements.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import {
  OnboardingWelcome,
  OnboardingWelcomeRow,
  ChecklistProgressFill,
  OnboardingChecklistStepButton,
  CompletedText,
} from "./OnboardingChecklistElements.tsx";
import { Trans } from "@lingui/react";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { SidebarThemedIconButton } from "../settings/ui/SidebarIconButton.tsx";
import { CollapseDiagonalIcon } from "../../shared/icons/CollapseDiagonalIcon.tsx";
import { i18n } from "@lingui/core";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import ConfettiExplosion from "react-confetti-explosion";
import { ExpandDiagonalIcon } from "../../shared/icons/ExpandDiagonalIcon.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import type { Dispatch, MouseEventHandler, SetStateAction } from "react";

function getStepLook({ isDone, followsAppTheme }: { isDone: boolean; followsAppTheme: boolean }) {
  if (isDone) return { circle: "bg-green-600", tick: "text-white" };
  return followsAppTheme
    ? { circle: "bg-slate-300 dark:bg-slate-950", tick: "text-slate-900 dark:text-white" }
    : { circle: "bg-slate-950", tick: "text-slate-950" };
}

interface OnboardingStepMarkProps {
  isDone: boolean;
  followsAppTheme: boolean;
  label: string;
}

/** Tick in a circle, green when the step is done. */
function OnboardingStepMark({ isDone, followsAppTheme, label }: OnboardingStepMarkProps) {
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

interface OnboardingChecklistHeaderProps {
  followsAppTheme: boolean;
  onMinimize: MouseEventHandler<HTMLButtonElement>;
  onDismiss: () => void;
}

// Welcome text with the minimise and close buttons
function OnboardingChecklistHeader({
  followsAppTheme,
  onMinimize,
  onDismiss,
}: OnboardingChecklistHeaderProps) {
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

interface OnboardingChecklistStepProps {
  item: { id: string; value: any; name: string; action: () => void };
  isLast: boolean;
  followsAppTheme: boolean;
}

function OnboardingChecklistStep({ item, isLast, followsAppTheme }: OnboardingChecklistStepProps) {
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

interface OnboardingChecklistPanelProps {
  isCollapsed: boolean;
  followsAppTheme: boolean;
  setIsCollapsed: Dispatch<SetStateAction<boolean>>;
  setDismissedOnboarding: (nextStateOrUpdater: boolean) => void;
  completedPercent: number;
  hasJustCompleted: boolean;
  checklistItems: { id: string; value: any; name: string; action: () => void }[];
}

export function OnboardingChecklistPanel({
  isCollapsed,
  followsAppTheme,
  setIsCollapsed,
  setDismissedOnboarding,
  completedPercent,
  hasJustCompleted,
  checklistItems,
}: OnboardingChecklistPanelProps) {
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
                  <ConfettiExplosion zIndex={"1000" as any} />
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
