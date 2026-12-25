import { Row } from "../Row.jsx";
import { InlineWarningIcon } from "../icons/InlineWarningIcon.jsx";

export function WarningAlert({ className, children }) {
  return (
    <Row role="alert" align="start" gap="2" className={className}>
      <InlineWarningIcon />
      {children}
    </Row>
  );
}
