import { joinClassNames } from "../../ChatUtilitiesParts/helpers/joinClassNames.jsx";
import { INLINE_LINK_CLASS } from "../../ui/AccountFormStyles.jsx";

// An underlined blue link inside a sentence.
// `className` adds classes; every other prop goes to the element.
export function InlineLink({ className, ...props }) {
  return (
    <a className={joinClassNames(INLINE_LINK_CLASS, className)} {...props} />
  );
}
