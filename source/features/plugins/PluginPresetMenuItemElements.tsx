import { Button } from "../../shared/ui/Button.tsx";
import { ConnectedSquaresIcon } from "../../shared/icons/ConnectedSquaresIcon.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function PresetIcon(props: ComponentProps<typeof ConnectedSquaresIcon>) {
  return (
    <ConnectedSquaresIcon
      className="w-6 h-6 p-0.5 flex-none text-slate-600 dark:text-slate-400"
      {...props}
    />
  );
}

export function PresetActiveMark(props: TextProps) {
  return (
    <Text
      layout="row"
      box="5"
      tone="accent"
      justify="center"
      className="dark:text-blue-500"
      {...props}
    />
  );
}

export function PluginPresetEditButton(props: ButtonProps) {
  return (
    <Button
      variant="faint"
      layout="rowCenter"
      box="8"
      rounded="lg"
      className="sm:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 transition-opacity"
      {...props}
    />
  );
}
