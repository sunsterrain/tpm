import { Row } from "../../shared/ui/Row.tsx";
import type { ComponentProps } from "react";

export function AuthenticatingPleaseWaitRow(props: ComponentProps<typeof Row>) {
  return <Row justify="end" gap="2" textSize="sm" tone="soft" mb="2" {...props} />;
}
