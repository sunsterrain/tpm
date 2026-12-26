import { ordered } from "./ordered.ts";
import { withIconContent } from "./withIconContent.jsx";
import { BUTTON_LOOKS } from "./buttonLooks.ts";

export function Button({ ...props }) {
  const { className, rest } = ordered(props, BUTTON_LOOKS);
  return <button className={className} {...withIconContent(rest)} />;
}
