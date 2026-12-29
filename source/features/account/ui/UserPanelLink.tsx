import { Anchor } from "../../../shared/ui/Anchor.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function UserPanelLink(props: TextProps) {
  return (
    <Anchor
      layout="rowStart"
      tone="whiteSoft"
      gap="2"
      rounded="md"
      px="4"
      py="2"
      fullWidth
      fill="whiteGlass"
      transition="colors"
      align="start"
      cursor="default"
      hoverFill="whiteGlassPlain"
      {...props}
    />
  );
}
