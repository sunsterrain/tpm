import { Row } from "../../../shared/ui/Row.tsx";
import type { ComponentProps } from "react";

export function StatHeadingRow(props: ComponentProps<typeof Row>) {
  return <Row gap="1" fitWidth cursor="default" weight="semibold" textSize="base" {...props} />;
}
