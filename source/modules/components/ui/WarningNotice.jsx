import { joinClassNames } from "../../ChatUtilitiesParts/helpers/joinClassNames.jsx";
import { WARNING_NOTICE_CLASS } from "../../ui/AccountFormStyles.jsx";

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
