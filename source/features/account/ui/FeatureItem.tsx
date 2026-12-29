import { CheckCircleFilledIcon } from "../../../shared/icons/CheckCircleFilledIcon.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import type { ReactNode } from "react";

export function FeatureItem({ children }: { children: ReactNode }) {
  return (
    <Row justify="start" gap="2">
      <CheckCircleFilledIcon shrinkNone tone="green-400" />
      <span>{children}</span>
    </Row>
  );
}
