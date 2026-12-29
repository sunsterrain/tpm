import { useHostedUser } from "./HostedUserProvider.tsx";
import { useMfaVerificationStatus } from "../authentication/useMfaVerificationStatus.ts";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ShieldIcon } from "../../shared/icons/ShieldIcon.tsx";
import { Trans } from "@lingui/react";
import { NavSecurityButton } from "./NavSecurityButton.tsx";
import type { MouseEventHandler } from "react";

interface NavSecuritySectionProps {
  hostConfig: any;
  onOpen: MouseEventHandler<HTMLButtonElement>;
  isAlwaysDark?: boolean;
}

export function NavSecuritySection({
  hostConfig,
  onOpen,
  isAlwaysDark = false,
}: NavSecuritySectionProps) {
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
