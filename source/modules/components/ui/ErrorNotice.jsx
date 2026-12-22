import { joinClassNames } from "../../ChatUtilitiesParts/helpers/joinClassNames.jsx";
import { ERROR_NOTICE_CLASS } from "../../ui/AccountFormStyles.jsx";

// A red box for an error message.
// `as` picks the element. `className` adds classes; every other prop goes to the element.
export function ErrorNotice({ as: Tag = "div", className, ...props }) {
  return (
    <Tag className={joinClassNames(ERROR_NOTICE_CLASS, className)} {...props} />
  );
}
