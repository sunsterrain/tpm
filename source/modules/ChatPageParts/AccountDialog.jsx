import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { useMountEffect } from "../ui/MountEffectHook.jsx";
import "../ChatPage.jsx";
import { AccountSecuritySection } from "../account/AccountSecuritySection.jsx";
import { AppDialog } from "../Dialog.jsx";
import { MFA_OPEN_SECURITY_SESSION_KEY } from "../account/MfaVerificationForm.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useCallback, useState } from "react";
import { useMfaVerificationStatus } from "./handleEnabled.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { DialogTitleText } from "../components/ui/DialogTitleText.jsx";
export function AccountDialog({
  target,
  setTarget,
  showSecurity = true,
  opensAfterLogin = false,
}) {
  const { _ } = useLingui();
  const [isBusy, setIsBusy] = useState(false);
  const { user } = useHostedUser();
  const isMissing = !!user && user.externalUserID !== "anonymous";
  useMfaVerificationStatus({
    enabled: showSecurity && isMissing,
  });
  const hasTarget = !!target;
  const [target2, setTarget2] = useState(target);
  const [dialogKey, setDialogKey] = useState(0);
  const [hadTarget, setHadTarget] = useState(hasTarget);
  if (hasTarget !== hadTarget) {
    setHadTarget(hasTarget);
    if (hasTarget) {
      setDialogKey((previousCount) => previousCount + 1);
    }
  }
  if (target && target !== target2) {
    setTarget2(target);
  }
  useMountEffect(() => {
    if (!opensAfterLogin) return;
    const storedValue = window.sessionStorage.getItem(
      MFA_OPEN_SECURITY_SESSION_KEY,
    );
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
  const handleBusyChange = useCallback((busy) => setIsBusy(busy), []);
  return (
    <AppDialog
      data-element-id="account-dialog"
      wide={true}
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
            <CloseIcon className="h-5 w-5" aria-hidden="true" />
          </ThemedButton>
        )}
      </SplitRow>
      {target2 ? (
        <AccountSecuritySection
          showSecurity={showSecurity}
          focusSection={target2 === "profile" ? "profile" : "security"}
          initialSecurityView={target2 === "newCodes" ? "newCodes" : "overview"}
          onBusyChange={handleBusyChange}
          key={`${dialogKey}-${user?.id || ""}`}
        />
      ) : null}
    </AppDialog>
  );
}
