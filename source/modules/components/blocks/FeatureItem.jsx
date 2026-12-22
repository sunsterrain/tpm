// A green check mark that never shrinks beside a feature name.
import { CheckCircleFilledIcon } from "../../icons/CheckCircleFilledIcon.jsx";
import { Row } from "../ui/Row.jsx";
export function FeatureItem({ children }) {
  return (
    <Row justify="start" gap="2">
      <CheckCircleFilledIcon className="text-green-400 flex-shrink-0" />
      <span>{children}</span>
    </Row>
  );
}
