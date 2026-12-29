import { useHostedUser } from "./HostedUserProvider.tsx";
import { useMfaVerificationStatus } from "../authentication/useMfaVerificationStatus.ts";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ShieldIcon } from "../../shared/icons/ShieldIcon.tsx";
import { Trans } from "@lingui/react";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { MouseEventHandler } from "react";

function NavSecurityButton({
  isAlwaysDark,
  ...props
}: Omit<ButtonProps, "isAlwaysDark"> & { isAlwaysDark: boolean }) {
  return (
    <Button
      rounded="lg"
      weight="medium"
      layout="row"
      gap="2"
      fullWidth
      transition="colors"
      scale="sm"
      padding="cozy"
      cursor="default"
      className={
        isAlwaysDark
          ? "text-white/80 hover:bg-white/10 hover:text-white active:bg-white/15"
          : "text-slate-900/80 hover:bg-slate-900/10 hover:text-slate-900 active:bg-slate-900/15 dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white dark:active:bg-white/15"
      }
      {...props}
    />
  );
}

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
