import { ordered } from "./ordered.ts";
import { FIELD_LOOKS } from "./fieldLooks.ts";

export function Field({ as: Tag = "input", ...props }) {
  const { className, rest } = ordered(props, FIELD_LOOKS);
  return <Tag className={className} {...rest} />;
}
