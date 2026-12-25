import { joinClassNames } from "../utils/joinClassNames.js";
import { ERROR_NOTICE_CLASS } from "./AccountFormStyles.js";

// A red box for an error message.
// `as` picks the element. `className` adds classes; every other prop goes to the element.
export function ErrorNotice({ as: Tag = "div", className, ...props }) {
  return (
    <Tag className={joinClassNames(ERROR_NOTICE_CLASS, className)} {...props} />
  );
}
