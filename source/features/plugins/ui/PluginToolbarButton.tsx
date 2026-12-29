import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function PluginToolbarButton(props: ButtonProps) {
  return (
    <Button
      rounded="xl"
      layout="rowCenter"
      gap="2"
      transition="colors"
      box="square"
      disabledCursor
      tone="strong"
      mutedText="light"
      h="10"
      outlineColor="slate"
      disabledFill="clear"
      className="hover:bg-slate-900/20 active:bg-slate-900/25"
      {...props}
    />
  );
}
