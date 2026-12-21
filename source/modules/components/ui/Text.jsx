import { cx } from "./cx.js";
const TONE = {
  body: "text-slate-600 dark:text-slate-400",
  captionGray: "text-gray-500",
  danger: "text-red-600 dark:text-red-400",
  error: "text-red-500",
  faint: "text-slate-400 dark:text-slate-500",
  faintGray: "text-gray-400 dark:text-gray-500",
  grayMuted: "text-gray-500 dark:text-gray-400",
  highlight: "bg-yellow-100",
  soft: "text-slate-500 dark:text-slate-400",
  strong: "text-slate-900 dark:text-white",
  success: "text-green-600",
};
const SCALE = {
  base: "text-base",
  lg: "text-lg",
  sm: "text-sm",
  xl: "text-xl",
  xl2: "text-2xl",
  xl3: "text-3xl",
  xs: "text-xs",
};
const WEIGHT = {
  bold: "font-bold",
  medium: "font-medium",
  semibold: "font-semibold",
};
const LAYOUT = {
  center: "text-center",
  row: "flex items-center",
  rowStart: "flex items-center justify-start",
  start: "text-start",
};
const GAP = {
  1: "gap-1",
  2: "gap-2",
};
const ROUNDED = {
  full: "rounded-full",
  md: "rounded-md",
};
export function Text({
  as: Tag = "span",
  tone,
  scale,
  weight,
  layout,
  gap,
  truncate,
  srOnly,
  noShrink,
  block,
  nowrap,
  rounded,
  italic,
  className,
  ...props
}) {
  return (
    <Tag
      className={cx(
        TONE[tone],
        SCALE[scale],
        WEIGHT[weight],
        LAYOUT[layout],
        GAP[gap],
        truncate && "truncate",
        srOnly && "sr-only",
        noShrink && "shrink-0",
        block && "block",
        nowrap && "whitespace-nowrap",
        ROUNDED[rounded],
        italic && "italic",
        className,
      )}
      {...props}
    />
  );
}
