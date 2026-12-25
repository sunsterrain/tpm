import { Anchor } from "../components/ui/Anchor.jsx";
import { ArrowUpRightIcon } from "../ChatPage.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";

export function FooterLinkCaption(props) {
  return (
    <Paragraph
      weight="medium"
      scale="xs"
      tone="grayFaint"
      uppercase
      {...props}
    />
  );
}

export function PageFooter(props) {
  return (
    <Anchor
      tone="white"
      scale="sm"
      block
      py="1"
      position="relative"
      fullWidth
      transition="all"
      fullHeight
      hoverTone="accentPlain"
      group
      {...props}
    />
  );
}

export function FooterLinkArrow(props) {
  return (
    <ArrowUpRightIcon
      className="absolute inset-y-0 mt-2 end-2.5 opacity-0 group-hover:opacity-100 h-4 w-4"
      {...props}
    />
  );
}
