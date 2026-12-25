import { DividerLine } from "./DividerLine.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { Text } from "../../../shared/ui/Text.jsx";

export function OrDivider({ children }) {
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
