import { joinClassNames } from "../../ChatUtilitiesParts/helpers/joinClassNames.jsx";
import { FIELD_LABEL_CLASS } from "../../ui/AccountFormStyles.jsx";

// The bold name of a form field.
// `as` picks the element. `className` adds classes; every other prop goes to the element.
export function FormLabel({ as: Tag = "label", className, ...props }) {
  return (
    <Tag className={joinClassNames(FIELD_LABEL_CLASS, className)} {...props} />
  );
}
