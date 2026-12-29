import { Row } from "../Row.tsx";
import type { ComponentProps } from "react";

export function BlueNoticeRow(props: ComponentProps<typeof Row>) {
  return <Row align="start" gap="2" textSize="sm" px="3" py="2" fill="blue" {...props} />;
}
