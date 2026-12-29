import type { ComponentProps } from "react";
import { ordered, type WithLooks } from "./ordered.ts";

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

const AXES = {
  tone: TONE,
  scale: SCALE,
  weight: WEIGHT,
  layout: LAYOUT,
  gap: GAP,
  fixed: "shrink-0",
  spaceY: SPACE_Y,
  leading: LEADING,
  noShrink: "shrink-0",
  truncate: "truncate",
};

export type FieldLabelProps = WithLooks<typeof AXES, ComponentProps<"label">>;

export function FieldLabel({ ...props }: FieldLabelProps) {
  const { className, rest } = ordered(props, AXES);
  return <label className={className} {...rest} />;
}
