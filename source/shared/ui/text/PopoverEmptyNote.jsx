import { Paragraph } from "../Paragraph.jsx";

export function PopoverEmptyNote(props) {
  return (
    <Paragraph
      px="2"
      py="6"
      layout="center"
      scale="sm"
      italic
      tone="soft"
      {...props}
    />
  );
}
