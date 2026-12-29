import type { ComponentProps } from "react";
import { withIconContent, type IconContentProps } from "./withIconContent.tsx";
import { buttonClassNames, type ButtonLooks } from "./buttonLooks.ts";

export type ButtonProps = ButtonLooks &
  Omit<ComponentProps<"button">, keyof ButtonLooks> &
  IconContentProps & {
    /** The theme when the button is drawn by another component (`as`). */
    theme?: string;
  };

export function Button({ variant, tabState, className, ...props }: ButtonProps) {
  return (
    <button
      className={buttonClassNames({ variant, tabState, className })}
      {...withIconContent(props)}
    />
  );
}
