import { Row } from "../../../shared/ui/Row.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function EditCustomModelSection(props: StackProps) {
  return (
    <Stack
      layout="column"
      line="slateGlassStrong"
      gap="3"
      mb="3"
      pb="3"
      borderBottom
      className="md:flex-row md:items-center md:justify-between"
      {...props}
    />
  );
}

export function ModelDocsRow(props: ComponentProps<typeof Row>) {
  return (
    <Row
      gap="1"
      antialiased
      shrinkNone
      justify="start"
      maxWidth="full"
      overflow="xAuto"
      align="none"
      {...props}
    />
  );
}

export function ModelDocsTabs(props: StackProps) {
  return <Stack layout="inline" padding="1" fill="grayLight" rounded="lg" {...props} />;
}
