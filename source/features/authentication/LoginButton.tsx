import { useState } from "react";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { i18n } from "@lingui/core";
import { OrganizationLogin } from "../organization/OrganizationLogin.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { HostConfig } from "../../shared/types";

function LoginButtonFrame({ small, ...props }: Omit<ButtonProps, "small"> & { small: boolean }) {
  return (
    <Button
      layout="inlineCenter"
      fill="ink"
      rounded="lg"
      gap="2"
      padding="chip"
      noShrink
      position="relative"
      outlineOffset
      tone="white"
      h="9"
      w="auto"
      outlineColor="slate"
      className={joinClassNames(
        "hover:bg-slate-900/80 active:bg-slate-900/75 dark:focus-visible:outline-white dark:text-slate-800 dark:hover:bg-slate-200/80 dark:active:bg-slate-200/75 dark:disabled:bg-neutral-700",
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
