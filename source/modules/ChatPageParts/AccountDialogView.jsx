import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import "../ChatPage.jsx";
import { AccountSecuritySection } from "../account/AccountSecuritySection.jsx";
import { AppDialog } from "../Dialog.jsx";
import { MFA_OPEN_SECURITY_SESSION_KEY } from "../account/MfaVerificationForm.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useLingui, Trans } from "@lingui/react";
import { DialogTitle } from "@headlessui/react";
import * as React from "react";
import { handleEnabled } from "./handleEnabled.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function AccountDialogView({
  target,
  setTarget,
  showSecurity = true,
  opensAfterLogin = false,
}) {
  let { _: _ } = useLingui(),
    [flag, setFlag] = React.useState(false),
    { user } = useHostedUser(),
    isMissing = !!user && "anonymous" !== user.externalUserID;
  handleEnabled({
    enabled: showSecurity && isMissing,
  });
  let isOpen = !!target,
    [state, setState] = React.useState(target),
    [count, setCount] = React.useState(0),
    [state2, setState2] = React.useState(isOpen);
  if (isOpen !== state2) {
    setState2(isOpen);
    isOpen && setCount((previousCount) => previousCount + 1);
  }
  target && target !== state && setState(target);
  MountEffectHook(() => {
    if (!opensAfterLogin) return;
    let storedValue = window.sessionStorage.getItem(
      MFA_OPEN_SECURITY_SESSION_KEY,
    );
    if (storedValue) {
      window.sessionStorage.removeItem(MFA_OPEN_SECURITY_SESSION_KEY);
      setTarget("newCodes" === storedValue ? "newCodes" : "security");
    }
  });
  let helper = () => {
      flag || setTarget(null);
    },
    handleBusyChange = React.useCallback((flag2) => setFlag(flag2), []);
  return (
    <AppDialog
      data-element-id="account-dialog"
      wide={true}
      position="top"
      open={isOpen}
      setOpen={helper}
      showCloseButton={false}
    >
      <Stack
        layout="row"
        align="center"
        justify="between"
        gap="3"
        className="mb-5"
      >
        <DialogTitle
          as="h2"
          className="text-xl font-semibold text-slate-900 dark:text-white"
        >
          <Trans id="AeXO77" />
        </DialogTitle>
        {flag ? null : (
          <ThemedButton
            data-element-id="account-dialog-close-button"
            theme="transparent"
            size="compact"
            className="-me-2"
            aria-label={_({
              id: "000hAO",
            })}
            onClick={helper}
          >
            <CloseIcon className="h-5 w-5" aria-hidden="true" />
          </ThemedButton>
        )}
      </Stack>
      {state ? (
        <AccountSecuritySection
          showSecurity={showSecurity}
          focusSection={"profile" === state ? "profile" : "security"}
          initialSecurityView={"newCodes" === state ? "newCodes" : "overview"}
          onBusyChange={handleBusyChange}
          key={`${count}-${user?.id || ""}`}
        />
      ) : null}
    </AppDialog>
  );
}
