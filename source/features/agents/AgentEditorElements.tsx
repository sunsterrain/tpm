import { Button } from "../../shared/ui/Button.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function EditorSectionDivider(props: TextProps) {
  return <Text mb="2.5" fullWidth fill="grayMist" className="dark:bg-zinc-700 h-px" {...props} />;
}

export function EditorBadgeLabel(props: TextProps) {
  return (
    <Text
      tone="grayLight"
      layout="inlineRow"
      scale="xs"
      weight="medium"
      rounded="md"
      px="2"
      py="0.5"
      ms="1"
      className="sm:ms-2 bg-gray-500/10 dark:bg-gray-700"
      {...props}
    />
  );
}

export function AgentsEditorPreviewButton(props: ButtonProps) {
  return (
    <Button
      layout="column"
      line="grayMid"
      rounded="xl"
      fullWidth
      padding="card"
      align="start"
      border
      overflowHidden
      shadow="sm"
      justify="start"
      className="items-start"
      {...props}
    />
  );
}

export function AgentEditorTitleRow(props: StackProps) {
  return <CenteredRow textSize="lg" weight="semibold" mb="2" spaceX="2" leading="6" {...props} />;
}

export function ChatExperienceGrid(props: ComponentProps<typeof ResponsiveGrid>) {
  return (
    <ResponsiveGrid
      className="@[700px]:divide-y-0 @[700px]:divide-x flex-1 dark:divide-zinc-700 divide-y divide-x-0 h-auto sm:h-full pt-16 sm:pt-0"
      {...props}
    />
  );
}
