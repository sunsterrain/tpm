import { IconButton } from "../../shared/ui/IconButton.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function ChatsRow(props: ComponentProps<typeof Row>) {
  return (
    <Row className="flex-row" gap="2" overflow="xAuto" scrollbar pb="2" align="none" {...props} />
  );
}

export function CloudFilesTypeButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      grow
      layout="row"
      gap="2"
      wrap="nowrap"
      className="outline-none"
      scale="sm"
      weight="medium"
      extraClassName="disabled:pointer-events-none"
      {...props}
    />
  );
}

export function InfoCircleIconRow(props: ComponentProps<typeof Row>) {
  return (
    <Row
      fullWidth
      tone="label"
      padding="3"
      extraClassName="bg-slate-100 dark:bg-slate-800"
      rounded="lg"
      gap="2"
      textSize="xs"
      align="none"
      {...props}
    />
  );
}

export function NoResultsSection(props: StackProps) {
  return <Stack pb="8" pt="8" textAlign="center" tone="body" {...props} />;
}
