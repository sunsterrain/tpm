import { Row } from "../../../shared/ui/Row.tsx";
import type { ComponentProps } from "react";

export function WrappingBaselineRow(props: ComponentProps<typeof Row>) {
  return <Row className="items-baseline" gap="2" wrapItems align="none" {...props} />;
}
