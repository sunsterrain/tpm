import type { ElementType } from "react";
import { ordered, type ElementAttributes, type WithLooks } from "./ordered.ts";
import { FIELD_LOOKS } from "./fieldLooks.ts";

export type FieldProps = WithLooks<typeof FIELD_LOOKS, ElementAttributes> & {
  as?: ElementType;
};

export function Field({ as: Tag = "input", ...props }: FieldProps) {
  const { className, rest } = ordered(props, FIELD_LOOKS);
  return <Tag className={className} {...rest} />;
}
