import { ProviderSettings } from "../providers/ProviderSettings.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";

import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import type { Dispatch, SetStateAction } from "react";

interface APIKeysDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  isAPIKeyOptional: boolean;
}

/** Lets the user enter or change the API keys of the AI providers. */
export function APIKeysDialog({ open, setOpen, isAPIKeyOptional }: APIKeysDialogProps) {
  return (
    <AppDialog
      data-element-id="api-keys-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      size="xl"
    >
      <DialogHeading weight="bold">
        <Trans id="faXgrj" /* Manage your API keys */ />
      </DialogHeading>
      <ProviderSettings
        isAPIKeyOptional={isAPIKeyOptional}
        onCompleted={() => {
          setOpen(false);
        }}
      />
    </AppDialog>
  );
}
