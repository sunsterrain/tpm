import { CloudLoginForm } from "../authentication/CloudLoginForm.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";

import { CloudLoginIntro } from "../authentication/CloudLoginIntro.jsx";

import { WorkspaceMessageColumn } from "./ChatWorkspaceElements.jsx";

/** The cloud login form next to a short introduction. */
export function CloudLoginDialog({ open, setOpen, defaultEmail, onLoggedIn }) {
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
        <div className="sm:w-1/2">
          <CloudLoginIntro />
        </div>
        <CenteredRow className="sm:w-1/2" padding="4">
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
