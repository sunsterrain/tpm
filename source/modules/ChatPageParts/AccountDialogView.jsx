import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { Translation, HostedUserProviderApi, MountEffectHookApi, MfaVerificationFormSection1, DialogApi, HeadlessuiReact3, ThemedButtonApi, CloseIconApi, AccountSecuritySectionApi } from "../ChatPage.jsx";
import * as React from "react";
import { handleEnabled } from "./handleEnabled.jsx";
export function AccountDialogView({
  target,
  setTarget,
  showSecurity = true,
  opensAfterLogin = false
}) {
  let {
      _: n
    } = (0, Translation.z)(),
    [i, r] = (0, React.useState)(false),
    {
      user
    } = (0, HostedUserProviderApi.y)(),
    o = !!user && "anonymous" !== user.externalUserID;
  handleEnabled({
    enabled: showSecurity && o
  });
  let d = !!target,
    [c, u] = (0, React.useState)(target),
    [m, x] = (0, React.useState)(0),
    [p, f] = (0, React.useState)(d);
  d !== p && (f(d), d && x(e => e + 1)), target && target !== c && u(target), (0, MountEffectHook)(() => {
    if (!opensAfterLogin) return;
    let e = window.sessionStorage.getItem(MfaVerificationFormSection1.J);
    e && (window.sessionStorage.removeItem(MfaVerificationFormSection1.J), setTarget("newCodes" === e ? "newCodes" : "security"));
  });
  let b = () => {
      i || setTarget(null);
    },
    j = (0, React.useCallback)(e => r(e), []);
  return <DialogApi.f data-element-id={"account-dialog"} wide={true} position={"top"} open={d} setOpen={b} showCloseButton={false}>
      {[<div className={"mb-5 flex items-center justify-between gap-3"}>
          {[<HeadlessuiReact3.F as={"h2"} className={"text-xl font-semibold text-slate-900 dark:text-white"}>
              {<Translation.O id={"AeXO77"} />}
            </HeadlessuiReact3.F>, i ? null : <ThemedButton data-element-id={"account-dialog-close-button"} theme={"transparent"} size={"compact"} className={"-me-2"} aria-label={n({
        id: "000hAO"
      })} onClick={b}>
                {<CloseIcon className={"h-5 w-5"} aria-hidden={"true"} />}
              </ThemedButton>]}
        </div>, c ? <AccountSecuritySectionApi.f showSecurity={showSecurity} focusSection={"profile" === c ? "profile" : "security"} initialSecurityView={"newCodes" === c ? "newCodes" : "overview"} onBusyChange={j} key={`${m}-${user?.id || ""}`} /> : null]}
    </DialogApi.f>;
}
