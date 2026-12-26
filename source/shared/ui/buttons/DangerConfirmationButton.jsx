import { ConfirmationButton } from "../ConfirmationButton.jsx";
import { DANGER_BUTTON_CLASS } from "../AccountFormStyles.ts";

/** Red text button that asks for a second click before it removes something. */
export function DangerConfirmationButton(props) {
  return <ConfirmationButton {...props} className={DANGER_BUTTON_CLASS} />;
}
