// An alert with a warning triangle.
import { Row } from "../ui/Row.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
export function WarningAlert({ className, children }) {
  return (
    <Row role="alert" align="start" gap="2" className={className}>
      <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
      {children}
    </Row>
  );
}
