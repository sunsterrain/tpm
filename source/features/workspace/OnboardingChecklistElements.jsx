import { Anchor } from "../../shared/ui/Anchor.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { Button } from "../../shared/ui/Button.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Text } from "../../shared/ui/Text.jsx";

export function OnboardingChecklistDocsLink(props) {
  return (
    <Anchor
      layout="row"
      tone="white"
      scale="sm"
      weight="medium"
      gap="2"
      rounded="md"
      px="3"
      py="1.5"
      fill="accent"
      line="transparent"
      border
      justify="center"
      shadow="sm"
      className="hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
      {...props}
    />
  );
}

export function OnboardingWelcome(props) {
  return (
    <Stack
      fullWidth
      justify="between"
      align="start"
      gap="1"
      layout="inline"
      className="overflow-visible"
      {...props}
    />
  );
}

export function OnboardingWelcomeRow(props) {
  return (
    <Row justify="start" gap="2" className="flex-shrink" minZero {...props} />
  );
}

export function ChecklistProgressFill(props) {
  return (
    <Box
      rounded="full"
      fill="greenStrong"
      transition="all"
      className="h-2 duration-[4000ms]"
      {...props}
    />
  );
}

export function OnboardingChecklistStepButton(props) {
  return (
    <Button
      rounded="full"
      layout="inline"
      gap="2"
      fullWidth
      align="start"
      cursor="default"
      group
      justify="start"
      noOutline
      className="items-start transition"
      {...props}
    />
  );
}

export function CompletedText(props) {
  return (
    <Text
      layout="inlineRow"
      gap="0.5"
      justify="start"
      column
      className="self-stretch pb-0.5"
      {...props}
    />
  );
}

export function OnboardingBarFrame({ followsAppTheme, ...props }) {
  return (
    <Box
      space="4"
      padding="4"
      rounded="xl"
      className={
        followsAppTheme
          ? "text-slate-900 dark:text-white bg-slate-200 dark:bg-[--workspace-color]"
          : "text-white bg-[--workspace-color]"
      }
      {...props}
    />
  );
}
