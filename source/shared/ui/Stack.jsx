import { ordered } from "./ordered.ts";
import { STACK_LOOKS } from "./stackLooks.ts";

// The box every layout is made of: a row, a column, a grid or a plain block.
// `as` picks the element, the props in STACK_LOOKS pick its look; every other prop goes to the element.
export function Stack({ as: Tag = "div", ...props }) {
  const { className, rest } = ordered(props, STACK_LOOKS);
  return <Tag className={className} {...rest} />;
}
