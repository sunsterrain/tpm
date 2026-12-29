import type { ComponentProps } from "react";

import { tooltip } from "../../shared/ui/tooltip.ts";
import { i18n } from "@lingui/core";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { MutedSpinner } from "../../shared/ui/MutedSpinner.tsx";
import { SignInIcon } from "../../shared/icons/libraryIcons.ts";

// Asks for a second click before logging out, and shows a spinner while that is under way.
export function LogoutButton({
  isLoggingOut,
  onLogout,
}: {
  isLoggingOut: boolean;
  onLogout: () => Promise<void>;
}) {
  if (isLoggingOut) return <MutedSpinner />;
  return (
    <ConfirmationButton
      data-element-id="user-panel-logout-button"
      className="cursor-default text-red-400"
      onConfirmed={onLogout}
    >
      <LogoutText {...tooltip(i18n._("Logout"))}>
        <SignInIcon className="w-5 h-5 -ms-1" />
      </LogoutText>
    </ConfirmationButton>
  );
}

function LogoutText(props: ComponentProps<"span">) {
  return (
    <span
      className="flex items-center h-10 w-10 text-white/50 rounded-full transition justify-center cursor-default hover:bg-white/20 hover:text-red-500"
      {...props}
    />
  );
}
