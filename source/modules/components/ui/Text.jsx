import { ordered } from "./ordered.js";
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
  inlineFlex: "inline-flex",
  row: "flex items-center",
  rowStart: "flex items-center justify-start",
  start: "text-start",
};
const GAP = {
  0.5: "gap-0.5",
  1: "gap-1",
  1.5: "gap-1.5",
  2: "gap-2",
  3: "gap-3",
};
const ROUNDED = {
  full: "rounded-full",
  md: "rounded-md",
};
const options = {
  1: "mb-1",
  10: "mb-10",
  2: "mb-2",
  2.5: "mb-2.5",
  3: "mb-3",
  4: "mb-4",
  6: "mb-6",
};
const MARGIN_TOP = {
  0.5: "mt-0.5",
  1: "mt-1",
  1.5: "mt-1.5",
  2: "mt-2",
  3: "mt-3",
  4: "mt-4",
  5: "mt-5",
  6: "mt-6",
};
const MARGIN_Y = {
  10: "my-10",
  2: "my-2",
  4: "my-4",
  6: "my-6",
};
const PADDING = {
  0.5: "p-0.5",
  1: "p-1",
  1.5: "p-1.5",
  3: "p-3",
  4: "p-4",
};
const PADDING_X = {
  1: "px-1",
  1.5: "px-1.5",
  2: "px-2",
  2.5: "px-2.5",
  3: "px-3",
  4: "px-4",
};
const PADDING_Y = {
  0.5: "py-0.5",
  1: "py-1",
  1.5: "py-1.5",
  10: "py-10",
  2: "py-2",
  2.5: "py-2.5",
  3: "py-3",
  4: "py-4",
  6: "py-6",
};
const POSITION = {
  absolute: "absolute",
  relative: "relative",
};
const AXES = {
  tone: TONE,
  scale: SCALE,
  weight: WEIGHT,
  layout: LAYOUT,
  gap: GAP,
  truncate: "truncate",
  srOnly: "sr-only",
  noShrink: "shrink-0",
  block: "block",
  nowrap: "whitespace-nowrap",
  rounded: ROUNDED,
  italic: "italic",
  mb: options,
  mt: MARGIN_TOP,
  my: MARGIN_Y,
  padding: PADDING,
  px: PADDING_X,
  py: PADDING_Y,
  flex: "flex",
  position: POSITION,
  hidden: "hidden",
  minZero: "min-w-0",
  fullWidth: "w-full",
  grow: "flex-1",
  inlineBlock: "inline-block",
  antialiased: "antialiased",
};
export function Text({ as: Tag = "span", ...props }) {
  const { className, rest } = ordered(props, AXES);
  return <Tag className={className} {...rest} />;
}
