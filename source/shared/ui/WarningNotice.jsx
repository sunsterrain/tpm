import { joinClassNames } from "../utils/joinClassNames.js";
import { WARNING_NOTICE_CLASS } from "./AccountFormStyles.js";

// An amber box for a warning.
// `as` picks the element. `className` adds classes; every other prop goes to the element.
export function WarningNotice({ as: Tag = "div", className, ...props }) {
  return (
    <Tag
      className={joinClassNames(WARNING_NOTICE_CLASS, className)}
      {...props}
    />
  );
}
