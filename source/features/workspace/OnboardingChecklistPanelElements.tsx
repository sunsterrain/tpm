import type { ReactNode } from "react"; import { Box } from "../../shared/ui/Box.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

type OnboardingDismissButtonProps = { children?: ReactNode } & Omit<
  NonNullable<ComponentProps<typeof ConfirmationButton>>,
  "followsAppTheme"
> & {
    followsAppTheme: boolean;
  };

export function OnboardingDismissButton({
  followsAppTheme,
  ...props
}: OnboardingDismissButtonProps) {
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

export function OnboardingProgressTrack({
  followsAppTheme,
  ...props
}: Omit<TextProps, "followsAppTheme"> & { followsAppTheme: boolean }) {
  return (
    <Text
      w="px"
      growWide
      minHeight="14px"
      origin="top-left"
      className={followsAppTheme ? "bg-slate-400 dark:bg-slate-600" : "bg-slate-600"}
      {...props}
    />
  );
}

type OnboardingPanelFrameProps = Omit<StackProps, "isCollapsed" | "followsAppTheme"> & {
  isCollapsed: boolean;
  followsAppTheme: boolean;
};

export function OnboardingPanelFrame({
  isCollapsed,
  followsAppTheme,
  ...props
}: OnboardingPanelFrameProps) {
  return (
    <Box
      space="4"
      padding="4"
      rounded="xl"
      className={joinClassNames(
        isCollapsed ? "px-4 py-2" : "p-4",
        followsAppTheme
          ? "text-slate-900 dark:text-white bg-slate-200 dark:bg-[--workspace-color]"
          : "text-white bg-[--workspace-color]",
      )}
      {...props}
    />
  );
}

export function OnboardingStepsArea({
  followsAppTheme,
  ...props
}: Omit<StackProps, "followsAppTheme"> & { followsAppTheme: boolean }) {
  return (
    <Box
      fullWidth
      rounded="full"
      h="2"
      className={followsAppTheme ? "bg-slate-300 dark:bg-slate-950" : "bg-slate-950"}
      {...props}
    />
  );
}
