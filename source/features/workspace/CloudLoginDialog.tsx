import { Box } from "../../shared/ui/Box.tsx";
import { CloudLoginForm } from "../authentication/CloudLoginForm.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";

import { CloudLoginIntro } from "../authentication/CloudLoginIntro.tsx";

import { WorkspaceMessageColumn } from "./ChatWorkspaceElements.tsx";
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
      <WorkspaceMessageColumn>
        <Box wSm="1/2">
          <CloudLoginIntro />
        </Box>
        <CenteredRow wSm="1/2" padding="4">
          <CloudLoginForm
            defaultEmail={defaultEmail}
            onLoggedIn={() => {
              setOpen(false);
              onLoggedIn();
            }}
          />
        </CenteredRow>
      </WorkspaceMessageColumn>
    </AppDialog>
  );
}
