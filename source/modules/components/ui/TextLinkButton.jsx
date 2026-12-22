import { joinClassNames } from "../../ChatUtilitiesParts/helpers/joinClassNames.jsx";
import { LINK_BUTTON_CLASS } from "../../ui/AccountFormStyles.jsx";

// A button that looks like a blue link.
// `className` adds classes; every other prop goes to the element.
export function TextLinkButton({ className, ...props }) {
  return (
    <button
      className={joinClassNames(LINK_BUTTON_CLASS, className)}
      {...props}
    />
  );
}
