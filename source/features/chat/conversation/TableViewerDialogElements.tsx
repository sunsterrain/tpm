import { Row } from "../../../shared/ui/Row.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function TableActionsRow(props: ComponentProps<typeof Row>) {
  return (
    <Row
      className="h-[1.75em]"
      align="end"
      justify="end"
      pb="1"
      extraClassName="print:invisible"
      {...props}
    />
  );
}

export function TableActionButtons(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="center"
      gap="0.5"
      transition="opacity"
      clickThrough
      opacity="none"
      className="group-hover/table:pointer-events-auto group-hover/table:opacity-100 group-focus-within/table:pointer-events-auto group-focus-within/table:opacity-100 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100"
      {...props}
    />
  );
}
