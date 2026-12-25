import { Row } from "../Row.jsx";

export function MutedHintRow(props) {
  return (
    <Row
      mt="2"
      align="start"
      gap="1.5"
      textSize="xs"
      tone="grayMuted"
      {...props}
    />
  );
}
