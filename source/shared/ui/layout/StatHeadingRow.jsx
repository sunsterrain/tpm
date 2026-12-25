import { Row } from "../Row.jsx";

export function StatHeadingRow(props) {
  return (
    <Row
      gap="1"
      fitWidth
      cursor="default"
      weight="semibold"
      textSize="base"
      {...props}
    />
  );
}
