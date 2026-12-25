import { useState } from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { OrganizationLogin } from "./OrganizationLogin.jsx";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
import { Button } from "../components/ui/Button.jsx";
export function LoginButton({ hostConfig, onLoggedIn, small }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Button
        data-element-id="login-button"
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
      </Button>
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
