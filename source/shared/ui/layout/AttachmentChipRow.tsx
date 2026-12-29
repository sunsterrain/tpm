import { Row } from "../Row.tsx";
import type { ComponentProps } from "react";

export function AttachmentChipRow(props: ComponentProps<typeof Row>) {
  return <Row justify="start" gap="2" wrapItems mt="2" {...props} />;
}
