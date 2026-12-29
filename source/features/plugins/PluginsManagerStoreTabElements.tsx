import { Button } from "../../shared/ui/Button.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function StoreColumn(props: StackProps) {
  return (
    <Column
      borderBottom
      line="slateLight"
      className="dark:border-slate-800"
      pb="2"
      gap="1"
      {...props}
    />
  );
}

export function PluginsManagerStoreTabFrame(props: ButtonProps) {
  return (
    <Button
      rounded="xl"
      weight="semibold"
      layout="row"
      gap="2"
      fullWidth
      transition="all"
      scale="sm"
      padding="narrow"
      truncate
      position="relative"
      tone="strong"
      outlineColor="slate"
      py="2.5"
      className="dark:focus-visible:outline-white"
      {...props}
    />
  );
}

export function SureRow(props: TextProps) {
  return (
    <InlineRow
      gap="2"
      px="4"
      py="2"
      fullWidth
      tone="white"
      rounded="lg"
      fill="redStrong"
      align="start"
      cursor="pointer"
      {...props}
    />
  );
}

export function UninstallRow(props: TextProps) {
  return (
    <InlineRow
      tone="danger"
      gap="2"
      px="4"
      py="2"
      fullWidth
      hoverFill="glassPressed"
      rounded="lg"
      transition="colors"
      align="start"
      cursor="pointer"
      {...props}
    />
  );
}

export function NoInstalledPluginsSection(props: StackProps) {
  return (
    <Stack
      layout="column"
      gap="1"
      scrollbar
      className="sm:overflow-x-hidden sm:flex-1 sm:overflow-y-auto sm:min-h-0"
      {...props}
    />
  );
}
