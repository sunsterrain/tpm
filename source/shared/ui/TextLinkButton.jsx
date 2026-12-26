import { joinClassNames } from "../utils/joinClassNames.ts";
import { LINK_BUTTON_CLASS } from "./AccountFormStyles.ts";

// A button that looks like a blue link.
// `className` adds classes; every other prop goes to the element.
export function TextLinkButton({ className, ...props }) {
  return <button className={joinClassNames(LINK_BUTTON_CLASS, className)} {...props} />;
}
