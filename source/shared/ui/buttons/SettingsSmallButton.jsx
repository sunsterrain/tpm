import { ActionButton } from "../ActionButton.jsx";

export function SettingsSmallButton(props) {
  return (
    <ActionButton
      transition="colors"
      padding="mini"
      disabledCursor
      className="mt-3"
      {...props}
    />
  );
}
