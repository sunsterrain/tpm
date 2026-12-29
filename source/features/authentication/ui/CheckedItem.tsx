import { CheckCircleFilledIcon } from "../../../shared/icons/CheckCircleFilledIcon.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import type { ReactNode } from "react";

export function CheckedItem({ children }: { children: ReactNode }) {
  return (
    <Row my="2" justify="start" gap="2">
      <CheckCircleFilledIcon tone="green-400" />
      <div>{children}</div>
    </Row>
  );
}
