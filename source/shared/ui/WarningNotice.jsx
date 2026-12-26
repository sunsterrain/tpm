import { joinClassNames } from "../utils/joinClassNames.ts";
import { WARNING_NOTICE_CLASS } from "./AccountFormStyles.ts";

// An amber box for a warning.
// `as` picks the element. `className` adds classes; every other prop goes to the element.
export function WarningNotice({ as: Tag = "div", className, ...props }) {
  return <Tag className={joinClassNames(WARNING_NOTICE_CLASS, className)} {...props} />;
}
