import { Row } from "../../../shared/ui/Row.jsx";

export function CurrentTagsRow(props) {
  return (
    <Row
      mt="6"
      textAlign="start"
      textSize="sm"
      align="end"
      spaceX="2"
      className="sm:space-x-4"
      {...props}
    />
  );
}
