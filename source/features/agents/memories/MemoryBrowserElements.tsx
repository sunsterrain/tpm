import { Box } from "../../../shared/ui/Box.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function MemoriesEmptyMessage(props: StackProps) {
  return (
    <Box
      tone="soft"
      fullWidth
      rounded="xl"
      textSize="sm"
      textAlign="center"
      px="4"
      py="8"
      dashed
      sideLine="thick"
      className="border-slate-300 dark:border-slate-600"
      {...props}
    />
  );
}

export function MemoryItem(props: ComponentProps<typeof Row>) {
  return (
    <Row
      gap="3"
      rounded="xl"
      px="2"
      py="2"
      className="hover:bg-slate-100 dark:hover:bg-white/10"
      {...props}
    />
  );
}

export function MemoryItemOpenButton(props: ButtonProps) {
  return (
    <Button
      layout="plainRow"
      gap="3"
      align="start"
      cursor="pointer"
      grow
      minWidthNone
      className="items-start"
      {...props}
    />
  );
}

export function MemoryItemTitle(props: StackProps) {
  return (
    <Box weight="semibold" truncate tone="slateStrong" className="dark:text-slate-100" {...props} />
  );
}

export function MemorySearchRow(props: StackProps) {
  return <WrappingRow mt="1" align="center" gapX="2" gapY="1" {...props} />;
}
