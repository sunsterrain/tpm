import { Row } from "../../../shared/ui/Row.tsx";
import type { ComponentProps } from "react";

export function StoreTitleRow(props: ComponentProps<typeof Row>) {
  return <Row gap="2" textSize="base" noShrink pb="4" {...props} />;
}
