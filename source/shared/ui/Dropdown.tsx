import type { ComponentProps } from "react";
import { Menu } from "@headlessui/react";
import { ordered, type WithLooks } from "./ordered.ts";

const POSITION = {
  relative: "relative",
  fromSmall: "sm:relative",
};

const LAYOUT = {
  inline: "inline-block",
  row: "flex",
  block: "block",
};

const ALIGN = {
  start: "text-start",
};

const LAYER = {
  10: "z-10",
  30: "z-30",
};

const GROW = {
  fill: "grow",
  fillMinZero: "min-w-0 grow",
};

const AXES = {
  position: POSITION,
  layout: LAYOUT,
  align: ALIGN,
  pushEnd: "ms-auto",
  layer: LAYER,
  grow: GROW,
  fullWidth: "w-full",
  noShrink: "shrink-0",
  joined: "-ms-px",
};

export type DropdownProps = WithLooks<typeof AXES, ComponentProps<typeof Menu>>;

// A menu: its button and its panel, positioned together.
// Every other prop goes to Menu.
export function Dropdown(props: DropdownProps) {
  const { className, rest } = ordered(props, AXES);
  return <Menu as="div" className={className} {...rest} />;
}
