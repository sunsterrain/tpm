import { Anchor } from "../../shared/ui/Anchor.tsx";
import { ArrowUpRightCurvedIcon } from "../../shared/icons/ArrowUpRightCurvedIcon.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function FooterLinkCaption(props: TextProps) {
  return <Paragraph weight="medium" scale="xs" tone="grayFaint" uppercase {...props} />;
}

export function PageFooter(props: TextProps) {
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

export function FooterLinkArrow(props: ComponentProps<typeof ArrowUpRightCurvedIcon>) {
  return (
    <ArrowUpRightCurvedIcon
      className="absolute inset-y-0 mt-2 end-2.5 opacity-0 group-hover:opacity-100 h-4 w-4"
      {...props}
    />
  );
}
