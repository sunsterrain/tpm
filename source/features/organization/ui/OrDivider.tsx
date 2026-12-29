import { DividerLine } from "./DividerLine.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { ReactNode } from "react";

export function OrDivider({ children }: { children: ReactNode }) {
  return (
    <Row my="4" gap="4">
      <DividerLine />
      <Text scale="sm" tone="faint">
        {children}
      </Text>
      <DividerLine />
    </Row>
  );
}
