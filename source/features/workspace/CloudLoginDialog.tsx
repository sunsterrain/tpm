import { CloudLoginForm } from "../authentication/CloudLoginForm.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";

import { CloudLoginIntro } from "../authentication/CloudLoginIntro.tsx";

import type { Dispatch, SetStateAction } from "react";

interface CloudLoginDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  defaultEmail: any;
  onLoggedIn: () => void;
}

/** The cloud login form next to a short introduction. */
export function CloudLoginDialog({
  open,
  setOpen,
  defaultEmail,
  onLoggedIn,
}: CloudLoginDialogProps) {
  return (
    <AppDialog
      data-element-id="cloud-login-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      size="3xl"
      padding={false}
    >
      <div className="flex flex-col items-stretch justify-center w-full sm:flex-row">
        <div className="sm:w-1/2">
          <CloudLoginIntro />
        </div>
        <div className="flex items-center justify-center sm:w-1/2 p-4">
          <CloudLoginForm
            defaultEmail={defaultEmail}
            onLoggedIn={() => {
              setOpen(false);
              onLoggedIn();
            }}
          />
        </div>
      </div>
    </AppDialog>
  );
}
