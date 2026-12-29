import type { ComponentProps } from "react";
import { ComboboxOption } from "@headlessui/react";
import { ordered, type WithLooks } from "./ordered.ts";

const HIGHLIGHT = {
  popup:
    "data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 hover:bg-slate-900/10 active:bg-slate-900/[15%] dark:hover:bg-white/20 dark:active:bg-white/25",
};

const ROUNDED = {
  tenPx: "rounded-[10px]",
};

const LAYOUT = {
  between: "flex items-center justify-between",
};

const TEXT = {
  menu: "text-base sm:text-sm font-normal",
};

const PADDING = {
  2: "p-2",
  menu: "px-2 py-2.5",
};

const GAP = {
  2: "gap-2",
};

const CURSOR = {
  pointer: "cursor-pointer",
  default: "cursor-default",
};

const TRANSITION = {
  colors: "transition-colors",
};

const TONE = {
  strong: "text-slate-900 dark:text-white",
};

const POSITION = {
  relative: "relative",
};

const AXES = {
  highlight: HIGHLIGHT,
  rounded: ROUNDED,
  layout: LAYOUT,
  text: TEXT,
  padding: PADDING,
  gap: GAP,
  fullWidth: "w-full",
  cursor: CURSOR,
  group: "group",
  transition: TRANSITION,
  tone: TONE,
  noSelect: "select-none",
  position: POSITION,
};

export type OptionRowProps = WithLooks<typeof AXES, ComponentProps<typeof ComboboxOption>>;

// One suggestion in an OptionList.
// Every other prop goes to ComboboxOption.
export function OptionRow(props: OptionRowProps) {
  const { className, rest }: any = ordered(props, AXES);
  return <ComboboxOption className={className} {...rest} />;
}
