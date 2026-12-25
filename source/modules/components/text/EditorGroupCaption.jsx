import { Paragraph } from "../ui/Paragraph.jsx";

export function EditorGroupCaption(props) {
  return (
    <Paragraph
      px="2"
      scale="sm"
      weight="semibold"
      tone="slateMuted"
      {...props}
    />
  );
}
