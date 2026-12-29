import type { ComponentProps } from "react";
import { ICON_LOOKS } from "./iconLooks.ts";
import { ordered, type WithLooks } from "./ordered.ts";

export type SvgIconProps = WithLooks<typeof ICON_LOOKS, ComponentProps<"svg">>;

// The frame of every icon. The props in ICON_LOOKS pick its look (`size="4"`, `noShrink`);
// every other prop goes to the svg element.
export function SvgIcon(props: SvgIconProps) {
  const { className, rest } = ordered(props, ICON_LOOKS);
  return <svg xmlns="http://www.w3.org/2000/svg" className={className || undefined} {...rest} />;
}
