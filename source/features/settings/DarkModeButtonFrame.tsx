import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function DarkModeButtonFrame(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      layout="rowCenter"
      transition="all"
      scale="xs"
      padding="mini"
      cursor="default"
      tone="white"
      fill="whiteGlassStrong"
      group
      spaceX="2"
      className="hover:bg-white/40"
      {...props}
    />
  );
}
