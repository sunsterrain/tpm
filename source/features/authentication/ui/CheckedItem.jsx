import { CheckCircleFilledIcon } from "../../../shared/icons/CheckCircleFilledIcon.jsx";
import { Row } from "../../../shared/ui/Row.jsx";

export function CheckedItem({ children }) {
  return (
    <Row my="2" justify="start" gap="2">
      <CheckCircleFilledIcon tone="green-400" />
      <div>{children}</div>
    </Row>
  );
}
