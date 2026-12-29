import { Row } from "../Row.tsx";
import type { ComponentProps } from "react";

export function GrowingLabelRow(props: ComponentProps<typeof Row>) {
  return <Row justify="start" gap="2" grow minZero {...props} />;
}
