import { Paragraph } from "../Paragraph.jsx";

export function ClampedItemDescription(props) {
  return (
    <Paragraph scale="xs" tone="body" breakWords lineClamp="2" {...props} />
  );
}
