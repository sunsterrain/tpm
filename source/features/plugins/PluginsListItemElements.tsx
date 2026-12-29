import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Button } from "../../shared/ui/Button.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function PluginListLabel(props: TextProps) {
  return <Text layout="rowStart" gap="2" minZero grow className="flex-row" {...props} />;
}

export function PluginListTitle(props: TextProps) {
  return <Text scale="sm" tone="strong" transition="colors" truncate {...props} />;
}

export function PluginDisabledDot(props: TextProps) {
  return <Text box="2" noShrink rounded="full" className="bg-gray-500" {...props} />;
}

type PluginListButtonProps = Omit<ButtonProps, "checked" | "idle"> & {
  checked: boolean;
  idle: boolean;
};

export function PluginListButton({ checked, idle, ...props }: PluginListButtonProps) {
  return (
    <Button
      layout="rowBetween"
      tone="strong"
      rounded="xl"
      gap="2"
      fullWidth
      transition="all"
      scale="sm"
      padding="narrow"
      position="relative"
      outlineColor="slate"
      py="2.5"
      className={joinClassNames(
        "dark:focus-visible:outline-white",
        checked
          ? "bg-slate-900/20 dark:bg-white/20"
          : idle
            ? "hover:bg-slate-900/10 dark:hover:bg-white/20"
            : "bg-slate-900/20 dark:bg-white/20",
      )}
      {...props}
    />
  );
}
