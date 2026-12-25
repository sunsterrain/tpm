import { Row } from "../ui/Row.jsx";

export function StrongSettingHeading(props) {
  return (
    <Row
      antialiased
      textSize="sm"
      weight="semibold"
      gap="2"
      tone="strong"
      leading="5"
      {...props}
    />
  );
}
