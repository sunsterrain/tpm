import { ProviderSettings } from "../providers/ProviderSettings.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { Trans } from "@lingui/react";

import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";

/** Lets the user enter or change the API keys of the AI providers. */
export function APIKeysDialog({ open, setOpen, isAPIKeyOptional }) {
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
