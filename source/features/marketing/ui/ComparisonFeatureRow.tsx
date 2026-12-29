import { Row } from "../../../shared/ui/Row.tsx";
import type { ComponentProps } from "react";

export function ComparisonFeatureRow(props: ComponentProps<typeof Row>) {
  return <Row align="start" gap="2.5" textSize="sm" px="5" py="4" {...props} />;
}
