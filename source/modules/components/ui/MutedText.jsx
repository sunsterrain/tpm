import { joinClassNames } from "../../ChatUtilitiesParts/helpers/joinClassNames.jsx";
import { MUTED_TEXT_CLASS } from "../../ui/AccountFormStyles.jsx";

// Small grey text under a title or a field.
// `as` picks the element. `className` adds classes; every other prop goes to the element.
export function MutedText({ as: Tag = "div", className, ...props }) {
  return (
    <Tag className={joinClassNames(MUTED_TEXT_CLASS, className)} {...props} />
  );
}
