import { joinClassNames } from "../utils/joinClassNames.ts";
import { withIconContent } from "./withIconContent.jsx";
import { NEUTRAL_BUTTON_CLASS } from "./AccountFormStyles.ts";

// A plain grey button with a hover background.
// `className` adds classes; every other prop goes to the element.
export function NeutralButton({ className, ...props }) {
  return (
    <button
      className={joinClassNames(NEUTRAL_BUTTON_CLASS, className)}
      {...withIconContent(props)}
    />
  );
}
