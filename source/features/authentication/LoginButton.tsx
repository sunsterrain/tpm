import { useState } from "react";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { i18n } from "@lingui/core";
import { OrganizationLogin } from "../organization/OrganizationLogin.tsx";

import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";
import type { HostConfig } from "../../shared/types";

function LoginButtonFrame({ small, ...props }: Omit<ButtonProps, "small"> & { small: boolean }) {
  return (
    <Button
      className={joinClassNames(
        "inline-flex items-center justify-center bg-slate-900 dark:bg-white rounded-lg gap-2 px-2 shrink-0 relative focus-visible:outline-offset-2 text-white h-9 w-auto focus-visible:outline-slate-900 hover:bg-slate-900/80 active:bg-slate-900/75 dark:focus-visible:outline-white dark:text-slate-800 dark:hover:bg-slate-200/80 dark:active:bg-slate-200/75 dark:disabled:bg-neutral-700",
        small ? "!text-sm" : "text-base",
      )}
      {...props}
    />
  );
}

interface LoginButtonProps {
  hostConfig: HostConfig;
  onLoggedIn: () => void;
  small: boolean;
}

export function LoginButton({ hostConfig, onLoggedIn, small }: LoginButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <LoginButtonFrame
        data-element-id="login-button"
        small={small}
        onClick={() => setIsOpen(true)}
        id="org-login-button"
      >
        {hostConfig.allowPublicUse && hostConfig.publicModeAllowSignUp
          ? i18n._("Login / Signup")
          : i18n._("Member login")}
      </LoginButtonFrame>
      <AppDialog
        data-element-id="org-login-dialog"
        open={isOpen}
        setOpen={() => setIsOpen(false)}
        showCloseButton={false}
      >
        <h2 className="text-center text-lg font-semibold mb-4">
          {i18n._("Login to")} {hostConfig.name}
        </h2>
        <OrganizationLogin hostConfig={hostConfig} onLoggedIn={onLoggedIn} />
      </AppDialog>
    </>
  );
}
