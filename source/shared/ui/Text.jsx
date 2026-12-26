import { ordered } from "./ordered.ts";
import { TEXT_LOOKS } from "./textLooks.ts";

export function Text({ as: Tag = "span", ...props }) {
  const { className, rest } = ordered(props, TEXT_LOOKS);
  return <Tag className={className} {...rest} />;
}
