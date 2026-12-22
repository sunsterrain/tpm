import { joinClassNames } from "../../ChatUtilitiesParts/helpers/joinClassNames.jsx";
import { FIELD_TITLE_CLASS } from "../../ui/AccountFormStyles.jsx";

// The title of a group of form fields, one size up from FormLabel.
// `as` picks the element. `className` adds classes; every other prop goes to the element.
export function FormTitle({ as: Tag = "h3", className, ...props }) {
  return (
    <Tag className={joinClassNames(FIELD_TITLE_CLASS, className)} {...props} />
  );
}
