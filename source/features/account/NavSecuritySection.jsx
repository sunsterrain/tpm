import { useHostedUser } from "./HostedUserProvider.jsx";
import { useMfaVerificationStatus } from "../authentication/useMfaVerificationStatus.ts";
import { Stack } from "../../shared/ui/Stack.jsx";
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
          icon={<ShieldIcon size="4" noShrink aria-hidden="true" />}
          type="button"
          data-element-id="nav-security-button"
          onClick={onOpen}
          isAlwaysDark={isAlwaysDark}
        >
          <Trans id="a3LDKx" /* Security */ />
        </NavSecurityButton>
      </Stack>
    );
  }
  return null;
}
