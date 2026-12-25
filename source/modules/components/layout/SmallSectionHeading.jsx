import { Row } from "../ui/Row.jsx";

export function SmallSectionHeading(props) {
  return (
    <Row
      gap="1"
      textSize="xs"
      weight="semibold"
      tone="label"
      mb="1.5"
      {...props}
    />
  );
}
