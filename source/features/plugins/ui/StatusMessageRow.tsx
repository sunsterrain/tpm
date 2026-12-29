import { Row } from "../../../shared/ui/Row.tsx";
import type { ComponentProps } from "react";

export function StatusMessageRow(props: ComponentProps<typeof Row>) {
  return <Row justify="start" gap="2" mt="4" textSize="sm" {...props} />;
}
