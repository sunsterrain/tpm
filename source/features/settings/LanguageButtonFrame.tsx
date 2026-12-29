import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function LanguageButtonFrame(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      weight="medium"
      layout="rowCenter"
      gap="1.5"
      transition="all"
      scale="sm"
      padding="mini"
      cursor="default"
      outlineOffset
      ring
      tone="white"
      fill="whiteGlassStrong"
      group
      outlineColor="white"
      outlineWidth="2"
      minWidthNone
      className="hover:bg-white/40"
      {...props}
    />
  );
}
