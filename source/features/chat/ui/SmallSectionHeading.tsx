import { Row } from "../../../shared/ui/Row.tsx";
import type { ComponentProps } from "react";

export function SmallSectionHeading(props: ComponentProps<typeof Row>) {
  return <Row gap="1" textSize="xs" weight="semibold" tone="label" mb="1.5" {...props} />;
}
