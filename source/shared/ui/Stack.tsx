import type { ElementType } from "react";
import { ordered, type ElementAttributes, type WithLooks } from "./ordered.ts";
import { STACK_LOOKS } from "./stackLooks.ts";

export type StackProps = WithLooks<typeof STACK_LOOKS, ElementAttributes> & {
  as?: ElementType;
};

// The box every layout is made of: a row, a column, a grid or a plain block.
// `as` picks the element, the props in STACK_LOOKS pick its look; every other prop goes to the element.
export function Stack({ as: Tag = "div", ...props }: StackProps) {
  const { className, rest } = ordered(props, STACK_LOOKS);
  return <Tag className={className} {...rest} />;
}
