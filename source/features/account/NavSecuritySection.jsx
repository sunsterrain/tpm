import { useHostedUser } from "./HostedUserProvider.jsx";
import { useMfaVerificationStatus } from "../authentication/useMfaVerificationStatus.ts";
import { Stack } from "../../shared/ui/Stack.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { ShieldIcon } from "../../shared/icons/ShieldIcon.jsx";
import { Trans } from "@lingui/react";
import { NavSecurityButton } from "./NavSecurityButton.jsx";

export function NavSecuritySection({ hostConfig, onOpen, isAlwaysDark = false }) {
  const { user } = useHostedUser();
  const currentUser = user || hostConfig?.currentUser;
  const managed =
    hostConfig?.managed &&
    !hostConfig.allowGuests &&
    !!currentUser &&
    currentUser.externalUserID !== "anonymous";
  const mfaVerificationStatus = useMfaVerificationStatus({
    enabled: managed,
  });
  if (managed && (mfaVerificationStatus?.available || mfaVerificationStatus?.enabled)) {
    return (
      <Stack data-element-id="nav-security-section" px="2" pb="2">
        <NavSecurityButton
          icon={<ShieldIcon className="h-4 w-4 shrink-0" aria-hidden="true" />}
          type="button"
          data-element-id="nav-security-button"
          onClick={onOpen}
          className={joinClassNames(
            isAlwaysDark
              ? "text-white/80 hover:bg-white/10 hover:text-white active:bg-white/15"
              : "text-slate-900/80 hover:bg-slate-900/10 hover:text-slate-900 active:bg-slate-900/15 dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white dark:active:bg-white/15",
          )}
        >
          <Trans id="a3LDKx" /* Security */ />
        </NavSecurityButton>
      </Stack>
    );
  }
  return null;
}
