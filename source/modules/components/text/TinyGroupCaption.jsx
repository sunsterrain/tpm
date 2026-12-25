import { Paragraph } from "../ui/Paragraph.jsx";

export function TinyGroupCaption(props) {
  return (
    <Paragraph
      tone="soft"
      weight="medium"
      scale="tiny"
      tracking="tight"
      {...props}
    />
  );
}
