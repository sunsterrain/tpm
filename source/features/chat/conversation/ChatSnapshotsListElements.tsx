import { Button } from "../../../shared/ui/Button.tsx";
import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function ChatSnapshotsCloudLoginButton(props: ButtonProps) {
  return (
    <Button
      variant="primaryFlat"
      rounded="lg"
      weight="medium"
      transition="colors"
      scale="sm"
      padding="md"
      {...props}
    />
  );
}

export function SnapshotsLoadingRow(props: StackProps) {
  return <Stack layout="row" align="center" justify="center" py="8" {...props} />;
}

export function ChatSnapshotsListFrame(props: StackProps) {
  return (
    <Stack
      layout="column"
      overflow="yAuto"
      className="divide-y divide-slate-900/5 dark:divide-white/5 max-h-[300px]"
      {...props}
    />
  );
}

export function ChatSnapshotsItem(props: ComponentProps<typeof SplitRow>) {
  return (
    <SplitRow
      py="2"
      px="2"
      gap="4"
      hoverFill="mist"
      rounded="lg"
      extraClassName="transition-colors"
      {...props}
    />
  );
}

export function SnapshotDetailsRow(props: StackProps) {
  return <WrappingRow align="center" gapX="3" gapY="1" minZero grow textSize="sm" {...props} />;
}

export function ChatSnapshotsViewButton(props: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      variant="linkHover"
      weight="medium"
      transition="colors"
      scale="sm"
      noShrink
      className="dark:hover:text-blue-300"
      {...props}
    />
  );
}
