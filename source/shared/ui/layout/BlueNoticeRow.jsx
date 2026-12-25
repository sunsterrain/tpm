import { Row } from "../Row.jsx";

export function BlueNoticeRow(props) {
  return (
    <Row
      align="start"
      gap="2"
      textSize="sm"
      px="3"
      py="2"
      fill="blue"
      {...props}
    />
  );
}
