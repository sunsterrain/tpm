import { Paragraph } from "../components/ui/Paragraph.jsx";

export function DefaultPrimaryModelText(props) {
  return (
    <Paragraph
      tone="strong"
      scale="sm"
      weight="semibold"
      layout="row"
      gap="2"
      antialiased
      leading="5"
      {...props}
    />
  );
}
