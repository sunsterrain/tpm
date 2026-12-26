import { CheckCircleFilledIcon } from "../../../shared/icons/CheckCircleFilledIcon.jsx";
import { Row } from "../../../shared/ui/Row.jsx";

export function FeatureItem({ children }) {
  return (
    <Row justify="start" gap="2">
      <CheckCircleFilledIcon shrinkNone tone="green-400" />
      <span>{children}</span>
    </Row>
  );
}
