import type { ReactNode, ComponentProps, Dispatch, MouseEventHandler, SetStateAction } from "react";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { Trans } from "@lingui/react";

import { SidebarThemedIconButton } from "../settings/ui/SidebarIconButton.tsx";
import { CollapseDiagonalIcon } from "../../shared/icons/CollapseDiagonalIcon.tsx";
import { i18n } from "@lingui/core";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import ConfettiExplosion from "react-confetti-explosion";
import { ExpandDiagonalIcon } from "../../shared/icons/ExpandDiagonalIcon.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";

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
    <span
      className={`inline-flex items-center rounded-full p-1 transition-colors h-[22px] justify-start ${look.circle ?? ""}`}
    >
      <CheckIcon className={joinClassNames("w-3.5 h-3.5", look.tick)} aria-label={label} />
    </span>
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
    <div className="w-full justify-between items-start gap-1 inline-flex overflow-visible">
      <div className="flex items-center justify-start gap-2 flex-shrink min-w-0">
        <div className="text-3xl flex-shrink-0">👋</div>
        <div className="w-full space-y-1 min-w-0">
          <div
            className={`text-sm font-semibold truncate leading-5 ${followsAppTheme ? "text-slate-900 dark:text-white" : "text-white"}`}
          >
            <Trans id="Welcome to TypingMind!" />
          </div>
          <div
            className={`text-xs font-normal truncate leading-4 ${followsAppTheme ? "text-slate-600 dark:text-slate-400" : "text-slate-400"}`}
          >
            <Trans id="Start your journey here" />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center gap-x-0.5 flex-shrink-0 overflow-visible">
        <SidebarThemedIconButton
          data-element-id="onboarding-checklist-minimize-button"
          onClick={onMinimize}
          icon={CollapseDiagonalIcon}
          size="small"
          aria-label={i18n._("Minimize")}
        />
        <OnboardingDismissButton
          data-element-id="onboarding-checklist-close-button"
          aria-label={i18n._("Close the onboarding checklist")}
          onConfirmed={onDismiss}
          followsAppTheme={followsAppTheme}
        >
          <CloseIcon className="w-5 h-5 md:w-4 md:h-4" />
        </OnboardingDismissButton>
      </div>
    </div>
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
      <span className="inline-flex items-center gap-0.5 justify-start flex-col self-stretch pb-0.5">
        <OnboardingStepMark
          isDone={item.value}
          followsAppTheme={followsAppTheme}
          label={item.value ? i18n._("Completed") : i18n._("Not completed yet")}
        />
        {isLast ? null : <OnboardingProgressTrack followsAppTheme={followsAppTheme} />}
      </span>
      <span
        className={`text-sm font-normal transition-colors leading-5 group-hover:opacity-65 ${isLast ? "" : "pb-5"} ${followsAppTheme ? "text-slate-900 dark:text-white" : "text-white"}`}
      >
        <Trans
          id="{0}"
          values={{
            0: item.name,
          }}
        />
      </span>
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
    <div className="p-2">
      <OnboardingPanelFrame isCollapsed={isCollapsed} followsAppTheme={followsAppTheme}>
        {isCollapsed ? null : (
          <OnboardingChecklistHeader
            followsAppTheme={followsAppTheme}
            onMinimize={() => setIsCollapsed(!isCollapsed)}
            onDismiss={() => setDismissedOnboarding(true)}
          />
        )}
        <div className="flex items-center justify-center gap-2">
          <OnboardingStepsArea followsAppTheme={followsAppTheme}>
            <div
              className="rounded-full bg-green-600 transition-all h-2 duration-[4000ms]"
              style={{
                width: `${completedPercent}%`,
              }}
            >
              {hasJustCompleted ? (
                <div className="flex items-center justify-center w-full h-0">
                  <ConfettiExplosion zIndex={"1000" as any} />
                </div>
              ) : null}
            </div>
          </OnboardingStepsArea>
          {isCollapsed ? (
            <SidebarThemedIconButton
              data-element-id="onboarding-checklist-expand-button"
              onClick={() => setIsCollapsed(!isCollapsed)}
              icon={ExpandDiagonalIcon}
              size="small"
              aria-label={i18n._("Expand")}
              className="cursor-default"
            />
          ) : null}
        </div>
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
    </div>
  );
}

function OnboardingChecklistStepButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-full inline-flex gap-2 w-full text-start cursor-default group justify-start focus:outline-0 items-start transition"
      {...props}
    />
  );
}

type OnboardingDismissButtonProps = { children?: ReactNode } & Omit<
  NonNullable<ComponentProps<typeof ConfirmationButton>>,
  "followsAppTheme"
> & {
    followsAppTheme: boolean;
  };

function OnboardingDismissButton({ followsAppTheme, ...props }: OnboardingDismissButtonProps) {
  return (
    <ConfirmationButton
      className={joinClassNames(
        "p-2 md:p-1 rounded-lg md:rounded-md justify-center items-center inline-flex cursor-default focus-visible:outline-blue-600 transition-colors text-sm",
        followsAppTheme
          ? "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/20 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-500"
          : "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400",
      )}
      {...props}
    />
  );
}

function OnboardingProgressTrack({
  followsAppTheme,
  ...props
}: Omit<ComponentProps<"span">, "followsAppTheme"> & { followsAppTheme: boolean }) {
  return (
    <span
      className={`w-px flex-grow min-h-[14px] origin-top-left ${followsAppTheme ? "bg-slate-400 dark:bg-slate-600" : "bg-slate-600"}`}
      {...props}
    />
  );
}

type OnboardingPanelFrameProps = Omit<ComponentProps<"div">, "isCollapsed" | "followsAppTheme"> & {
  isCollapsed: boolean;
  followsAppTheme: boolean;
};

function OnboardingPanelFrame({
  isCollapsed,
  followsAppTheme,
  ...props
}: OnboardingPanelFrameProps) {
  return (
    <div
      className={`space-y-4 p-4 rounded-xl ${joinClassNames(
        isCollapsed ? "px-4 py-2" : "p-4",
        followsAppTheme
          ? "text-slate-900 dark:text-white bg-slate-200 dark:bg-[--workspace-color]"
          : "text-white bg-[--workspace-color]",
      )}`}
      {...props}
    />
  );
}

function OnboardingStepsArea({
  followsAppTheme,
  ...props
}: Omit<ComponentProps<"div">, "followsAppTheme"> & { followsAppTheme: boolean }) {
  return (
    <div
      className={`w-full rounded-full h-2 ${followsAppTheme ? "bg-slate-300 dark:bg-slate-950" : "bg-slate-950"}`}
      {...props}
    />
  );
}
