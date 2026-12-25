import { Row } from "../../../shared/ui/Row.jsx";

export function StoreItemCard(props) {
  return (
    <Row
      padding="4"
      gap="2"
      rounded="xl"
      bordered
      line="slate"
      highlight="glass"
      group
      cursor="pointer"
      {...props}
    />
  );
}
