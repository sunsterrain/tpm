import { cx } from "./cx.js";
const TONE = {
  strong: "dark:text-white text-slate-900",
};
const SCALE = {
  base: "text-base",
  sm: "text-sm",
};
const WEIGHT = {
  medium: "font-medium",
  semibold: "font-semibold",
};
const LAYOUT = {
  block: "block",
  column: "flex flex-col",
  rowBetween: "flex items-center justify-between",
  rowStart: "flex items-center justify-start",
};
const GAP = {
  1: "gap-1",
  2: "gap-2",
};
const SPACE_Y = {
  2: "space-y-2",
};
const LEADING = {
  5: "leading-5",
  6: "leading-6",
  normal: "leading-normal",
};
export function FieldLabel({
  tone,
  scale,
  weight,
  layout,
  gap,
  fixed,
  spaceY,
  leading,
  noShrink,
  truncate,
  className,
  ...props
}) {
  return (
    <label
      className={cx(
        TONE[tone],
        SCALE[scale],
        WEIGHT[weight],
        LAYOUT[layout],
        GAP[gap],
        fixed && "shrink-0",
        SPACE_Y[spaceY],
        LEADING[leading],
        noShrink && "shrink-0",
        truncate && "truncate",
        className,
      )}
      {...props}
    />
  );
}
