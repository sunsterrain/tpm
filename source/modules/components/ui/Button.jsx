import { cx } from "./cx.js";
const VARIANT = {
  card: "bg-white border border-gray-200 dark:bg-zinc-800 dark:border-zinc-600 dark:hover:text-white hover:shadow-md hover:text-black shadow-sm text-gray-500",
  danger:
    "bg-red-600 border border-transparent disabled:bg-gray-400 focus:ring-red-500 hover:bg-red-700 shadow-sm text-white",
  field:
    "dark:disabled:text-zinc-600 dark:text-zinc-100 disabled:text-gray-400 focus:ring-blue-500 text-gray-800",
  ghost:
    "active:bg-slate-900/20 dark:active:bg-white/20 dark:hover:bg-white/10 hover:bg-slate-900/10",
  glass: "bg-white/10 hover:bg-white/20 text-white/80",
  link: "hover:underline text-blue-500",
  linkAuto: "dark:text-blue-500 hover:underline text-blue-600",
  linkDanger: "dark:text-red-400 hover:underline text-red-600",
  linkHover: "dark:text-blue-400 hover:text-blue-700 text-blue-600",
  linkMuted:
    "dark:hover:text-white dark:text-slate-400 hover:text-slate-900 hover:underline text-slate-600",
  linkSoft: "dark:text-blue-400 hover:underline text-blue-600",
  menu: "active:bg-slate-900/25 dark:active:bg-white/25 dark:hover:bg-white/20 dark:text-white hover:bg-slate-900/20 text-slate-900",
  menuDanger:
    "active:bg-slate-900/25 dark:active:bg-white/25 dark:hover:bg-white/20 dark:text-red-400 hover:bg-slate-900/20 text-red-600",
  outline:
    "bg-white hover:bg-gray-50 ring-1 ring-gray-300 ring-inset shadow-sm text-gray-900",
  primary:
    "bg-blue-600 border border-transparent disabled:bg-gray-400 focus:ring-blue-500 hover:bg-blue-700 shadow-sm text-white",
  primaryFlat: "bg-blue-600 hover:bg-blue-700 text-white",
  solid:
    "active:bg-blue-600/75 bg-blue-600 dark:disabled:text-neutral-500 disabled:bg-gray-200 disabled:text-neutral-400 focus-visible:outline-blue-600 hover:bg-blue-600/80 text-white",
  success:
    "bg-green-600 border border-transparent disabled:bg-gray-400 focus:ring-green-500 hover:bg-green-700 shadow-sm text-white",
};
const ROUNDED = {
  full: "rounded-full",
  lg: "rounded-lg",
  md: "rounded-md",
  sm: "rounded",
  tenPx: "rounded-[10px]",
  xl: "rounded-xl",
};
const WEIGHT = {
  medium: "font-medium",
  normal: "font-normal",
  semibold: "font-semibold",
};
const LAYOUT = {
  inlineCenter: "inline-flex items-center justify-center",
  inlineRow: "inline-flex items-center",
  row: "flex items-center",
  rowBetween: "flex items-center justify-between",
  rowCenter: "flex items-center justify-center",
  rowStart: "flex items-center justify-start",
};
const GAP = {
  1: "gap-1",
  1.5: "gap-1.5",
  2: "gap-2",
  space1: "space-x-1",
};
const TRANSITION = {
  all: "transition-all",
  colors: "transition-colors",
};
const SCALE = {
  base: "text-base",
  sm: "text-sm",
  xs: "text-xs",
};
const PADDING = {
  chip: "px-2",
  compact: "px-3 py-1.5",
  cozy: "px-3 py-2",
  icon: "p-1",
  iconLg: "p-1.5",
  iconMd: "p-2",
  md: "px-4 py-2",
  mini: "px-2 py-1",
  narrow: "px-3",
  slim: "px-2 py-2",
  tight: "px-2.5 py-1",
  wide: "px-4",
};
const BOX = {
  10: "h-10 w-10",
  8: "h-8 w-8",
  9: "h-9 w-9",
  square: "aspect-square",
};
const ALIGN = {
  center: "text-center",
  start: "text-start",
};
const CURSOR = {
  default: "cursor-default",
  pointer: "cursor-pointer",
};
const WRAP = {
  nowrap: "whitespace-nowrap",
};
const POSITION = {
  absolute: "absolute",
  relative: "relative",
};
export function Button({
  variant,
  mutedWhenDisabled,
  slateOutline,
  menuFocus,
  rounded,
  weight,
  layout,
  gap,
  fullWidth,
  focusRing,
  transition,
  scale,
  padding,
  box,
  align,
  cursor,
  wrap,
  truncate,
  noShrink,
  position,
  antialiased,
  border,
  overflowHidden,
  outlineOffset,
  disabledCursor,
  grow,
  ring,
  className,
  ...props
}) {
  return (
    <button
      className={cx(
        VARIANT[variant],
        mutedWhenDisabled &&
          "dark:disabled:text-neutral-500 disabled:text-neutral-400",
        slateOutline && "focus-visible:outline-slate-500",
        menuFocus &&
          "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20",
        ROUNDED[rounded],
        WEIGHT[weight],
        LAYOUT[layout],
        GAP[gap],
        fullWidth && "w-full",
        focusRing && "focus:outline-none focus:ring-2 focus:ring-offset-2",
        TRANSITION[transition],
        SCALE[scale],
        PADDING[padding],
        BOX[box],
        ALIGN[align],
        CURSOR[cursor],
        WRAP[wrap],
        truncate && "truncate",
        noShrink && "shrink-0",
        POSITION[position],
        antialiased && "antialiased",
        border && "border",
        overflowHidden && "overflow-hidden",
        outlineOffset && "focus-visible:outline-offset-2",
        disabledCursor && "disabled:cursor-default",
        grow && "flex-1",
        ring && "focus-visible:outline",
        className,
      )}
      {...props}
    />
  );
}
