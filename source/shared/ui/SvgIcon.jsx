import { ICON_LOOKS } from "./iconLooks.ts";
import { ordered } from "./ordered.ts";

// The frame of every icon. The props in ICON_LOOKS pick its look (`size="4"`, `noShrink`);
// every other prop goes to the svg element.
export function SvgIcon(props) {
  const { className, rest } = ordered(props, ICON_LOOKS);
  return <svg xmlns="http://www.w3.org/2000/svg" className={className || undefined} {...rest} />;
}
