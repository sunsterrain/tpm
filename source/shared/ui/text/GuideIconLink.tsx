import { Anchor } from "../Anchor.tsx";
import type { TextProps } from "../Text.tsx";

export function GuideIconLink(props: TextProps) {
  return <Anchor tone="faint" hoverTone="accentLight" noShrink transition="colors" {...props} />;
}
