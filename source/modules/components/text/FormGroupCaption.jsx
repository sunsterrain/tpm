import { Paragraph } from "../ui/Paragraph.jsx";

export function FormGroupCaption(props) {
  return (
    <Paragraph
      px="2"
      scale="sm"
      cursor="default"
      tone="captionGray"
      weight="semibold"
      {...props}
    />
  );
}
