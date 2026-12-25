import { Paragraph } from "../ui/Paragraph.jsx";

export function DetailsEmptyNote(props) {
  return (
    <Paragraph
      scale="sm"
      italic
      tone="soft"
      padding="4"
      layout="center"
      {...props}
    />
  );
}
