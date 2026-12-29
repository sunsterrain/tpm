import { Box } from "../../shared/ui/Box.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { MenuPanel } from "../../shared/ui/MenuPanel.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.tsx";
import type { MenuPanelProps } from "../../shared/ui/MenuPanel.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function ArtifactCopiedIcon(props: ComponentProps<typeof CheckIcon>) {
  return <CheckIcon className="w-4 h-4 shrink-0 text-green-600 dark:text-green-400" {...props} />;
}

export function ArtifactWarningIcon(props: ComponentProps<typeof WarningTriangleIcon>) {
  return (
    <WarningTriangleIcon
      className="w-4 h-4 shrink-0 self-center cursor-help text-amber-700 dark:text-amber-400"
      {...props}
    />
  );
}

export function ArtifactViewSwitch(props: StackProps) {
  return (
    <Box
      gap="0.5"
      padding="0.5"
      hidden
      fill="slateMist"
      ms="auto"
      className="rounded-[9.5px] dark:bg-white/15 sm:inline-flex"
      {...props}
    />
  );
}

export function ArtifactToolbar(props: MenuPanelProps) {
  return (
    <MenuPanel
      transition
      surface="popupPlain"
      fade
      rounded="xl"
      padding="2"
      anchorGap="4"
      layer="80"
      grow="topEnd"
      className="data-[closed]:scale-95 data-[enter]:duration-100 data-[leave]:duration-75"
      {...props}
    />
  );
}

export function ArtifactMenuDivider(props: StackProps) {
  return <Box my="1" borderTop line="slateLight" className="dark:border-white/[15%]" {...props} />;
}

export function ArtifactLoading(props: StackProps) {
  return (
    <Stack
      tone="grayMuted"
      layout="row"
      align="center"
      justify="center"
      position="absolute"
      edges="all"
      {...props}
    />
  );
}
