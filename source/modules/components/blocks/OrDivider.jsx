// A horizontal rule with a word in the middle.
import { DividerLine } from "../common/DividerLine.jsx";
import { Row } from "../ui/Row.jsx";
import { Text } from "../ui/Text.jsx";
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
