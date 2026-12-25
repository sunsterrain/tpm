import { Row } from "../ui/Row.jsx";

export function WrappingBaselineRow(props) {
  return (
    <Row className="items-baseline" gap="2" wrapItems align="none" {...props} />
  );
}
