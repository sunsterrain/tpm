import type { ElementType } from "react";
import { ordered, type ElementAttributes, type WithLooks } from "./ordered.ts";
import { TEXT_LOOKS } from "./textLooks.ts";

export type TextProps = WithLooks<typeof TEXT_LOOKS, ElementAttributes> & {
  as?: ElementType;
};

export function Text({ as: Tag = "span", ...props }: TextProps) {
  const { className, rest } = ordered(props, TEXT_LOOKS);
  return <Tag className={className} {...rest} />;
}
