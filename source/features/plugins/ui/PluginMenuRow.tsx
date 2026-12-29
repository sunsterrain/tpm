import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import type { ComponentProps } from "react";

const FOCUS_CLASSES = {
  menu: "data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20",
  keyboard: "outline-none focus-visible:bg-slate-900/10 dark:focus-visible:bg-white/20",
};
const ENABLED_CLASS =
  "cursor-pointer hover:bg-slate-900/10 active:bg-slate-900/[15%] dark:hover:bg-white/20 dark:active:bg-white/25";

type PluginMenuRowProps = Omit<ComponentProps<typeof SplitRow>, "disabled" | "focusStyle"> & {
  disabled: boolean;
  focusStyle?: "keyboard" | "menu";
};

/** Row in a plugin menu; `focusStyle` says whether the menu or the browser marks the focus. */
export function PluginMenuRow({ disabled, focusStyle = "menu", ...props }: PluginMenuRowProps) {
  const stateClass = disabled ? "opacity-50 cursor-not-allowed" : ENABLED_CLASS;
  return (
    <SplitRow
      gap="2"
      fullWidth
      textSize="base"
      px="2"
      py="1.5"
      rounded="tenPx"
      transition="colors"
      className={`${FOCUS_CLASSES[focusStyle]} ${stateClass}`}
      {...props}
    />
  );
}
