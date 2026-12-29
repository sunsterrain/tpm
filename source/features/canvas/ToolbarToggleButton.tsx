import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function ToolbarToggleButton(props: ButtonProps) {
  return (
    <Button
      layout="rowCenter"
      focusOutline="blueStrong"
      box="7"
      rounded="lg"
      noShrink
      fadedWhenDisabled
      className="enabled:hover:bg-gray-200 enabled:hover:dark:bg-zinc-700"
      {...props}
    />
  );
}
