import { Row } from "../../shared/ui/Row.tsx";
import type { ComponentProps } from "react";

export function UsageRow(props: ComponentProps<typeof Row>) {
  return <Row mx="auto" fullWidth maxWidth="2xl" gap="1" {...props} />;
}
