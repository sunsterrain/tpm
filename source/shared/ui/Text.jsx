import { ordered } from "./ordered.js";
import { TEXT_LOOKS } from "./textLooks.js";

export function Text({ as: Tag = "span", ...props }) {
  const { className, rest } = ordered(props, TEXT_LOOKS);
  return <Tag className={className} {...rest} />;
}
