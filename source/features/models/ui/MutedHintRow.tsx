import { Row } from "../../../shared/ui/Row.tsx";
import type { ComponentProps } from "react";

export function MutedHintRow(props: ComponentProps<typeof Row>) {
  return <Row mt="2" align="start" gap="1.5" textSize="xs" tone="grayMuted" {...props} />;
}
