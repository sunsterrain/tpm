import type { ComponentProps } from "react";
import { ordered, type WithLooks } from "./ordered.ts";
import { withIconContent, type IconContentProps } from "./withIconContent.tsx";
import { BUTTON_LOOKS } from "./buttonLooks.ts";

export type ButtonProps = WithLooks<typeof BUTTON_LOOKS, ComponentProps<"button">> &
  IconContentProps & {
    /** The theme when the button is drawn by another component (`as`). */
    theme?: string;
  };

export function Button({ ...props }: ButtonProps) {
  const { className, rest } = ordered(props, BUTTON_LOOKS);
  return <button className={className} {...withIconContent(rest)} />;
}
