import { Paragraph } from "../../../shared/ui/Paragraph.jsx";

export function PromptGroupCaption(props) {
  return (
    <Paragraph
      layout="row"
      gap="2"
      scale="sm"
      cursor="default"
      tone="captionGray"
      weight="semibold"
      {...props}
    />
  );
}
