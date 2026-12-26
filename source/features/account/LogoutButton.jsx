import { tooltip } from "../../shared/ui/tooltip.ts";
import { i18n } from "@lingui/core";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { MutedSpinner } from "../../shared/ui/MutedSpinner.jsx";
import { SignInIcon } from "../../shared/icons/libraryIcons.ts";
import { LogoutText } from "./UserPanelElements.jsx";

// Asks for a second click before logging out, and shows a spinner while that is under way.
export function LogoutButton({ isLoggingOut, onLogout }) {
  if (isLoggingOut) return <MutedSpinner />;
  return (
    <ConfirmationButton
      data-element-id="user-panel-logout-button"
      cursor="default"
      className="text-red-400"
      onConfirmed={onLogout}
    >
      <LogoutText
        {...tooltip(
          i18n._({
            id: "nOhz3x" /* Logout */,
          }),
        )}
      >
        <SignInIcon className="w-5 h-5 -ms-1" />
      </LogoutText>
    </ConfirmationButton>
  );
}
