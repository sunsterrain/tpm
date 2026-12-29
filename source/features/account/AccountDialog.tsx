import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { AccountSecuritySection } from "./AccountSecuritySection.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { MFA_OPEN_SECURITY_SESSION_KEY } from "../authentication/MfaVerificationForm.tsx";
import { useHostedUser } from "./HostedUserProvider.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useCallback, useState } from "react";
import { useMfaVerificationStatus } from "../authentication/useMfaVerificationStatus.ts";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { DialogTitleText } from "../../shared/ui/DialogTitleText.tsx";

interface AccountDialogProps {
  target: string | null;
  setTarget: (target: string | null) => void;
  showSecurity?: boolean;
  opensAfterLogin?: boolean;
}

export function AccountDialog({
  target,
  setTarget,
  showSecurity = true,
  opensAfterLogin = false,
}: AccountDialogProps) {
  const { _ } = useLingui();
  const [isBusy, setIsBusy] = useState(false);
  const { user } = useHostedUser();
  const hasNamedAccount = !!user && user.externalUserID !== "anonymous";
  useMfaVerificationStatus({
    enabled: showSecurity && hasNamedAccount,
  });
  const hasTarget = !!target;
  const [lastTarget, setLastTarget] = useState(target);
  const [dialogKey, setDialogKey] = useState(0);
  const [hadTarget, setHadTarget] = useState(hasTarget);
  if (hasTarget !== hadTarget) {
    setHadTarget(hasTarget);
    if (hasTarget) {
      setDialogKey((previousCount) => previousCount + 1);
    }
  }
  if (target && target !== lastTarget) {
    setLastTarget(target);
  }
  useMountEffect(() => {
    if (!opensAfterLogin) return;
    const storedValue = window.sessionStorage.getItem(MFA_OPEN_SECURITY_SESSION_KEY);
    if (storedValue) {
      window.sessionStorage.removeItem(MFA_OPEN_SECURITY_SESSION_KEY);
      setTarget(storedValue === "newCodes" ? "newCodes" : "security");
    }
  });
  const setOpen = () => {
    if (!isBusy) {
      setTarget(null);
    }
  };
  const handleBusyChange = useCallback((busy: boolean) => setIsBusy(busy), []);
  return (
    <AppDialog
      data-element-id="account-dialog"
      size="lg"
      position="top"
      open={hasTarget}
      setOpen={setOpen}
      showCloseButton={false}
    >
      <SplitRow mb="5" gap="3">
        <DialogTitleText as="h2" tone="strong" scale="xl" weight="semibold">
          <Trans id="AeXO77" /* Account */ />
        </DialogTitleText>
        {isBusy ? null : (
          <ThemedButton
            data-element-id="account-dialog-close-button"
            theme="transparent"
            size="compact"
            className="-me-2"
            aria-label={_({
              id: "000hAO" /* Close Account */,
            })}
            onClick={setOpen}
          >
            <CloseIcon size="5" aria-hidden="true" />
          </ThemedButton>
        )}
      </SplitRow>
      {lastTarget ? (
        <AccountSecuritySection
          showSecurity={showSecurity}
          focusSection={lastTarget === "profile" ? "profile" : "security"}
          initialSecurityView={lastTarget === "newCodes" ? "newCodes" : "overview"}
          onBusyChange={handleBusyChange}
          key={`${dialogKey}-${user?.id || ""}`}
        />
      ) : null}
    </AppDialog>
  );
}
