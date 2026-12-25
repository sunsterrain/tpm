import { Row } from "../ui/Row.jsx";

export function ToolCallSummaryRow(props) {
  return (
    <Row
      textSize="xs"
      tone="body"
      truncate
      fullWidth
      justify="start"
      gap="2"
      {...props}
    />
  );
}
