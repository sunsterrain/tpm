import { cx } from "./cx.js";
const SURFACE = {
  panel: "bg-slate-50 dark:bg-white/10 p-4 rounded-xl",
};
const LAYOUT = {
  column: "flex flex-col",
  grid: "grid",
  inline: "inline-flex",
  row: "flex",
  wrap: "flex flex-wrap",
};
const ALIGN = {
  center: "items-center",
  end: "items-end",
  start: "items-start",
  stretch: "items-stretch",
};
const JUSTIFY = {
  between: "justify-between",
  center: "justify-center",
  end: "justify-end",
  start: "justify-start",
};
const GAP = {
  1: "gap-1",
  2: "gap-2",
  3: "gap-3",
  4: "gap-4",
};
const SPACE = {
  1: "space-y-1",
  2: "space-y-2",
  3: "space-y-3",
  4: "space-y-4",
  5: "space-y-5",
  6: "space-y-6",
};
const POSITION = {
  absolute: "absolute",
  relative: "relative",
};
const PADDING = {
  2: "p-2",
  4: "p-4",
};
const ROUNDED = {
  full: "rounded-full",
  xl: "rounded-xl",
};
const TEXT_SIZE = {
  sm: "text-sm",
  xs: "text-xs",
};
const TEXT_ALIGN = {
  center: "text-center",
};
const WEIGHT = {
  semibold: "font-semibold",
};
export function Stack({
  surface,
  layout,
  align,
  justify,
  gap,
  space,
  fullWidth,
  grow,
  noShrink,
  minZero,
  position,
  padding,
  rounded,
  textSize,
  textAlign,
  weight,
  className,
  ...props
}) {
  return (
    <div
      className={cx(
        SURFACE[surface],
        LAYOUT[layout],
        ALIGN[align],
        JUSTIFY[justify],
        GAP[gap],
        SPACE[space],
        fullWidth && "w-full",
        grow && "flex-1",
        noShrink && "shrink-0",
        minZero && "min-w-0",
        POSITION[position],
        PADDING[padding],
        ROUNDED[rounded],
        TEXT_SIZE[textSize],
        TEXT_ALIGN[textAlign],
        WEIGHT[weight],
        className,
      )}
      {...props}
    />
  );
}
