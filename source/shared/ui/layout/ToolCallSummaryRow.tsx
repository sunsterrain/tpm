import { Row } from "../Row.tsx";
import type { ComponentProps } from "react";

export function ToolCallSummaryRow(props: ComponentProps<typeof Row>) {
  return <Row textSize="xs" tone="body" truncate fullWidth justify="start" gap="2" {...props} />;
}
