import { ordered } from "./ordered.js";
import { withIconContent } from "./withIconContent.jsx";
import { BUTTON_LOOKS } from "./buttonLooks.js";

export function Button({ ...props }) {
  const { className, rest } = ordered(props, BUTTON_LOOKS);
  return <button className={className} {...withIconContent(rest)} />;
}
