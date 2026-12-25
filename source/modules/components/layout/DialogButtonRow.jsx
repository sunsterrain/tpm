import { Row } from "../ui/Row.jsx";

export function DialogButtonRow(props) {
  return (
    <Row
      className="flex-col-reverse"
      responsiveRow
      extraClassName="sm:justify-end"
      gap="2"
      align="none"
      {...props}
    />
  );
}
