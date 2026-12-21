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
export function AccountDialogView({
  target,
  setTarget,
  showSecurity = true,
  opensAfterLogin = false,
}) {
  let { _: n } = useLingui(),
    [i, r] = React.useState(false),
    { user } = useHostedUser(),
    o = !!user && "anonymous" !== user.externalUserID;
  handleEnabled({
    enabled: showSecurity && o,
  });
  let d = !!target,
    [c, u] = React.useState(target),
    [m, x] = React.useState(0),
    [p, f] = React.useState(d);
  if (d !== p) {
    f(d);
    d && x((e) => e + 1);
  }
  target && target !== c && u(target);
  MountEffectHook(() => {
    if (!opensAfterLogin) return;
    let e = window.sessionStorage.getItem(MFA_OPEN_SECURITY_SESSION_KEY);
    if (e) {
      window.sessionStorage.removeItem(MFA_OPEN_SECURITY_SESSION_KEY);
      setTarget("newCodes" === e ? "newCodes" : "security");
    }
  });
  let b = () => {
      i || setTarget(null);
    },
    j = React.useCallback((e) => r(e), []);
  return (
    <AppDialog
      data-element-id="account-dialog"
      wide={true}
      position="top"
      open={d}
      setOpen={b}
      showCloseButton={false}
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <DialogTitle
          as="h2"
          className="text-xl font-semibold text-slate-900 dark:text-white"
        >
          <Trans id="AeXO77" />
        </DialogTitle>
        {i ? null : (
          <ThemedButton
            data-element-id="account-dialog-close-button"
            theme="transparent"
            size="compact"
            className="-me-2"
            aria-label={n({
              id: "000hAO",
            })}
            onClick={b}
          >
            <CloseIcon className="h-5 w-5" aria-hidden="true" />
          </ThemedButton>
        )}
      </div>
      {c ? (
        <AccountSecuritySection
          showSecurity={showSecurity}
          focusSection={"profile" === c ? "profile" : "security"}
          initialSecurityView={"newCodes" === c ? "newCodes" : "overview"}
          onBusyChange={j}
          key={`${m}-${user?.id || ""}`}
        />
      ) : null}
    </AppDialog>
  );
}
