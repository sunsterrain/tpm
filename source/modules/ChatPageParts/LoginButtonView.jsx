import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { OrganizationLogin } from "./OrganizationLogin.jsx";
import { Text } from "../components/ui/Text.jsx";
export function LoginButtonView({ hostConfig, onLoggedIn, small }) {
  let [isOpen, setIsOpen] = React.useState(false);
  return (
    <ReactJsxRuntime.Fragment>
      <button
        data-element-id="login-button"
        className={joinClassNames(
          small ? "!text-sm" : "text-base",
          "focus-visible:outline-offset-2 rounded-lg inline-flex items-center justify-center shrink-0 relative gap-2 h-9 w-auto px-2 text-white bg-slate-900 hover:bg-slate-900/80 active:bg-slate-900/75 focus-visible:outline-slate-900 dark:focus-visible:outline-white dark:bg-white dark:text-slate-800 dark:hover:bg-slate-200/80 dark:active:bg-slate-200/75 dark:disabled:bg-neutral-700",
        )}
        onClick={() => setIsOpen(true)}
        id="org-login-button"
      >
        {hostConfig.allowPublicUse && hostConfig.publicModeAllowSignUp
          ? i18n._({
              id: "FK_gUg",
            })
          : i18n._({
              id: "oiVyaD",
            })}
      </button>
      <AppDialog
        data-element-id="org-login-dialog"
        open={isOpen}
        setOpen={() => setIsOpen(false)}
        showCloseButton={false}
      >
        <Text
          as="h2"
          scale="lg"
          weight="semibold"
          layout="center"
          className="mb-4"
        >
          {i18n._({
            id: "pzMtjG",
          })}{" "}
          {hostConfig.name}
        </Text>
        <OrganizationLogin hostConfig={hostConfig} onLoggedIn={onLoggedIn} />
      </AppDialog>
    </ReactJsxRuntime.Fragment>
  );
}
