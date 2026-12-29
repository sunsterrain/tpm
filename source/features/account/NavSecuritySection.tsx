import { useHostedUser } from "./HostedUserProvider.tsx";
import { useMfaVerificationStatus } from "../authentication/useMfaVerificationStatus.ts";

import { ShieldIcon } from "../../shared/icons/ShieldIcon.tsx";
import { Trans } from "@lingui/react";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";
import type { MouseEventHandler } from "react";

function NavSecurityButton({
  isAlwaysDark,
  ...props
}: Omit<ButtonProps, "isAlwaysDark"> & { isAlwaysDark: boolean }) {
  return (
    <Button
      className={`rounded-lg font-medium flex items-center gap-2 w-full transition-colors text-sm px-3 py-2 cursor-default ${
        isAlwaysDark
          ? "text-white/80 hover:bg-white/10 hover:text-white active:bg-white/15"
          : "text-slate-900/80 hover:bg-slate-900/10 hover:text-slate-900 active:bg-slate-900/15 dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white dark:active:bg-white/15"
      }`}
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
      <div data-element-id="nav-security-section" className="px-2 pb-2">
        <NavSecurityButton
          icon={<ShieldIcon className="w-4 h-4 shrink-0" aria-hidden="true" />}
          type="button"
          data-element-id="nav-security-button"
          onClick={onOpen}
          isAlwaysDark={isAlwaysDark}
        >
          <Trans id="Security" />
        </NavSecurityButton>
      </div>
    );
  }
  return null;
}
