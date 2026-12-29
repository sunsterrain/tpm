import { ConfirmationButton } from "../ConfirmationButton.tsx";
import { DANGER_BUTTON_CLASS } from "../AccountFormStyles.ts";
import type { ComponentProps } from "react";

/** Red text button that asks for a second click before it removes something. */
export function DangerConfirmationButton(props: ComponentProps<typeof ConfirmationButton>) {
  return <ConfirmationButton {...props} className={DANGER_BUTTON_CLASS} />;
}
