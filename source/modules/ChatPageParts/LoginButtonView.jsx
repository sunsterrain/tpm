import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ChatUtilitiesApi, Locale, DialogApi } from "../ChatPage.jsx";
import { OrganizationLogin } from "./OrganizationLogin.jsx";
export function LoginButtonView({
  hostConfig,
  onLoggedIn,
  small
}) {
  let [a, n] = (0, React.useState)(false);
  return <ReactJsxRuntime.Fragment>
      {[<button data-element-id={"login-button"} className={(0, ChatUtilitiesApi.joinClassNames)(small ? "!text-sm" : "text-base", "focus-visible:outline-offset-2 rounded-lg inline-flex items-center justify-center shrink-0 relative gap-2 h-9 w-auto px-2 text-white bg-slate-900 hover:bg-slate-900/80 active:bg-slate-900/75 focus-visible:outline-slate-900 dark:focus-visible:outline-white dark:bg-white dark:text-slate-800 dark:hover:bg-slate-200/80 dark:active:bg-slate-200/75 dark:disabled:bg-neutral-700")} onClick={() => n(true)} id={"org-login-button"}>
          {hostConfig.allowPublicUse && hostConfig.publicModeAllowSignUp ? Locale.f._({
        id: "FK_gUg"
      }) : Locale.f._({
        id: "oiVyaD"
      })}
        </button>, <DialogApi.f data-element-id={"org-login-dialog"} open={a} setOpen={() => n(false)} showCloseButton={false}>
          {[<h2 className={"text-lg text-center mb-4 font-semibold"}>
              {[Locale.f._({
          id: "pzMtjG"
        }), " ", hostConfig.name]}
            </h2>, <OrganizationLogin hostConfig={hostConfig} onLoggedIn={onLoggedIn} />]}
        </DialogApi.f>]}
    </ReactJsxRuntime.Fragment>;
}
