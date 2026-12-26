import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Button } from "../../shared/ui/Button.jsx";
import { Text } from "../../shared/ui/Text.jsx";

export function PluginListLabel(props) {
  return (
    <Text
      layout="rowStart"
      gap="2"
      minZero
      grow
      className="flex-row"
      {...props}
    />
  );
}

export function PluginListTitle(props) {
  return (
    <Text scale="sm" tone="strong" transition="colors" truncate {...props} />
  );
}

export function PluginDisabledDot(props) {
  return (
    <Text box="2" noShrink rounded="full" className="bg-gray-500" {...props} />
  );
}

export function PluginListButton({ checked, idle, ...props }) {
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
