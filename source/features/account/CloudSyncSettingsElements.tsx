import { Button } from "../../shared/ui/Button.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { MenuTriggerProps } from "../../shared/ui/MenuTrigger.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function SyncStatusSection(props: StackProps) {
  return (
    <Stack
      layout="row"
      gap="4"
      alignSm="center"
      justifySm="between"
      className="flex-row"
      {...props}
    />
  );
}

export function LastSyncText(props: TextProps) {
  return (
    <Paragraph
      flex
      alignItems="center"
      className="flex-wrap"
      gap="1"
      scale="xs"
      extraClassName="text-slate-600 dark:text-slate-300"
      layout="start"
      {...props}
    />
  );
}

export function SyncNowSection(props: StackProps) {
  return <Stack ms="auto" layout="inline" rounded="md" align="stretch" {...props} />;
}

export function SettingsCloudSyncButton(props: ButtonProps) {
  return (
    <Button
      variant="solid"
      rounded="lg"
      weight="semibold"
      layout="inlineCenter"
      gap="1.5"
      transition="colors"
      scale="sm"
      padding="narrow"
      align="center"
      truncate
      antialiased
      outlineOffset
      h="9"
      leading="5"
      joined="start"
      className="sm:px-3.5"
      {...props}
    />
  );
}

export function SettingsCloudSyncMenu(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      variant="solid"
      layout="inlineCenter"
      box="9"
      rounded="lg"
      weight="semibold"
      gap="1.5"
      transition="colors"
      scale="sm"
      align="center"
      antialiased
      outlineOffset
      leading="5"
      joined="end"
      squareAspect
      sideLine="start"
      className="data-[open]:bg-blue-600/75 border-black/40 disabled:border-black/5"
      {...props}
    />
  );
}

export function WarningTriangleIconRow(props: StackProps) {
  return (
    <WrappingRow
      align="center"
      gapX="3"
      gapY="2"
      rounded="xl"
      bordered
      line="danger"
      fill="danger"
      padding="3"
      extraClassName="dark:border-red-500/30 dark:bg-red-500/10"
      {...props}
    />
  );
}

export function SettingsCloudSyncReviewUnsyncedButton(props: ButtonProps) {
  return (
    <Button
      rounded="lg"
      weight="semibold"
      transition="colors"
      scale="xs"
      padding="compact"
      noShrink
      outlineOffset
      ring
      variant="red"
      outlineWidth="2"
      {...props}
    />
  );
}

export function SettingsCloudSyncPendingButton(props: ButtonProps) {
  return (
    <Button
      scale="xs"
      outlineOffset
      w="fit"
      underlineOnHover
      className="text-orange-600 dark:text-orange-500 focus-visible:outline-orange-600"
      {...props}
    />
  );
}

export function SyncUnavailableColumn(props: StackProps) {
  return <Column tone="warning" textSize="xs" textAlign="start" gap="2" {...props} />;
}

export function StoredDataColumn(props: StackProps) {
  return <Column gap="5" px="4" py="2" fill="mist" rounded="xl" {...props} />;
}

export function StoredDataText(props: TextProps) {
  return <Paragraph leading="none" className="pt-2" scale="base" weight="medium" {...props} />;
}

export function StorageLimitTag(props: TextProps) {
  return (
    <Text
      scale="xs"
      fill="slateGlass"
      rounded="md"
      px="1.5"
      py="0.5"
      extraClassName="text-slate-600 dark:text-slate-300"
      {...props}
    />
  );
}
