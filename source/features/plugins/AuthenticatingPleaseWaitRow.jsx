import { Row } from "../../shared/ui/Row.jsx";

export function AuthenticatingPleaseWaitRow(props) {
  return (
    <Row justify="end" gap="2" textSize="sm" tone="soft" mb="2" {...props} />
  );
}
