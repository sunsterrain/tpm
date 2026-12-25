import { ordered } from "./ordered.js";
import { FIELD_LOOKS } from "./fieldLooks.js";

export function Field({ as: Tag = "input", ...props }) {
  const { className, rest } = ordered(props, FIELD_LOOKS);
  return <Tag className={className} {...rest} />;
}
