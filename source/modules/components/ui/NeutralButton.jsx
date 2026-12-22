import { joinClassNames } from "../../ChatUtilitiesParts/helpers/joinClassNames.jsx";
import { NEUTRAL_BUTTON_CLASS } from "../../ui/AccountFormStyles.jsx";

// A plain grey button with a hover background.
// `className` adds classes; every other prop goes to the element.
export function NeutralButton({ className, ...props }) {
  return (
    <button
      className={joinClassNames(NEUTRAL_BUTTON_CLASS, className)}
      {...props}
    />
  );
}
