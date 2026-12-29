import { useState } from "react";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { i18n } from "@lingui/core";
import { OrganizationLogin } from "../organization/OrganizationLogin.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { LoginButtonFrame } from "./LoginButtonFrame.tsx";
import type { HostConfig } from "../../shared/types";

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
          ? i18n._({
              id: "FK_gUg" /* Login / Signup */,
            })
          : i18n._({
              id: "oiVyaD" /* Member login */,
            })}
      </LoginButtonFrame>
      <AppDialog
        data-element-id="org-login-dialog"
        open={isOpen}
        setOpen={() => setIsOpen(false)}
        showCloseButton={false}
      >
        <DialogHeading scale="lg" mb="4">
          {i18n._({
            id: "pzMtjG" /* Login to */,
          })}{" "}
          {hostConfig.name}
        </DialogHeading>
        <OrganizationLogin hostConfig={hostConfig} onLoggedIn={onLoggedIn} />
      </AppDialog>
    </>
  );
}
