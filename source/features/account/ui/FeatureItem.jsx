import { CheckCircleFilledIcon } from "../../../shared/icons/CheckCircleFilledIcon.jsx";
import { Row } from "../../../shared/ui/Row.jsx";

export function FeatureItem({ children }) {
  return (
    <Row justify="start" gap="2">
      <CheckCircleFilledIcon className="text-green-400 flex-shrink-0" />
      <span>{children}</span>
    </Row>
  );
}
