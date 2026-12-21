import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ShieldIcon } from "../icons/ShieldIcon.jsx";
import { Translation, AccountSecuritySectionSection1, MfaVerificationFormSection1, ChatUtilitiesApi, ShieldIconApi, ThemedButtonApi, CloseIconApi } from "../ChatPage.jsx";
import * as React from "react";
import { AccountDialogView } from "./AccountDialogView.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function MfaRequiredBannerView({
  requirement,
  orgID,
  workspaceName,
  fullWidth = false,
  onOpenSecurity
}) {
  let {
      i18n,
      _: r
    } = (0, Translation.z)(),
    l = requirement?.state === "upcoming",
    o = (0, AccountSecuritySectionSection1.H)({
      orgID,
      userID: requirement?.userID,
      requiredFrom: requirement?.requiredFrom
    }),
    [d, c] = (0, React.useState)(true);
  (0, React.useEffect)(() => {
    c(function (e) {
      try {
        return "1" === window.localStorage.getItem(e);
      } catch (error) {
        return false;
      }
    }(o));
  }, [o]);
  let [u, m] = (0, React.useState)(false),
    [x, p] = (0, React.useState)(false);
  (0, React.useEffect)(() => {
    let e = e => {
      e.detail?.enabled && m(true);
    };
    return window.addEventListener(MfaVerificationFormSection1.I, e), () => window.removeEventListener(MfaVerificationFormSection1.I, e);
  }, []);
  let f = onOpenSecurity ? null : <AccountDialogView target={x ? "security" : null} setTarget={e => p(!!e)} />;
  if (!(l && !d && !u)) return f;
  let b = (0, AccountSecuritySectionSection1.C)({
    i18n,
    requiredFrom: requirement.requiredFrom
  });
  return <ReactJsxRuntime.Fragment>
      {[<div className={fullWidth ? "sticky top-0 z-40 bg-white dark:bg-[--main-dark-color]" : void 0}>
          {<div data-element-id={"mfa-required-banner"} role={"status"} className={(0, ChatUtilitiesApi.joinClassNames)("flex items-start gap-2 bg-blue-50 px-3 py-2 text-sm text-blue-700 dark:bg-blue-500/10 dark:text-blue-400", fullWidth ? "w-full" : "rounded-lg")}>
              {[<ShieldIcon aria-hidden={"true"} className={"mt-2 h-4 w-4 shrink-0"} />, <div className={"flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1"}>
                  {[<p className={"min-w-0 break-words py-1.5"}>
                      {workspaceName && b ? <Translation.O id={"zReXaF"} values={{
              workspaceName,
              date: b
            }} /> : b ? <Translation.O id={"mHYemb"} values={{
              date: b
            }} /> : <Translation.O id={"7806dL"} />}
                    </p>, <ThemedButton data-element-id={"mfa-required-banner-set-up-button"} theme={"slate"} className={"!h-8 shrink-0 !rounded-lg !px-3 !text-xs"} onClick={() => {
            onOpenSecurity ? onOpenSecurity() : p(true);
          }}>
                      {<Translation.O id={"TqD3H5"} />}
                    </ThemedButton>]}
                </div>, <button type={"button"} data-element-id={"mfa-required-banner-dismiss-button"} aria-label={r({
          id: "1QfxQT"
        })} className={"-me-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg hover:bg-blue-100 focus-visible:outline-blue-600 dark:hover:bg-blue-500/20"} onClick={() => {
          try {
            window.localStorage.setItem(o, "1");
          } catch (error) {
            console.error(error);
          }
          c(true);
        }}>
                  {<CloseIcon aria-hidden={"true"} className={"h-4 w-4"} />}
                </button>]}
            </div>}
        </div>, f]}
    </ReactJsxRuntime.Fragment>;
}
