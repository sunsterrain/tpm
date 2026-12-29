import { ProviderSettings } from "../providers/ProviderSettings.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";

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
      <h2 className="text-center text-xl font-bold">
        <Trans id="Manage your API keys" />
      </h2>
      <ProviderSettings
        isAPIKeyOptional={isAPIKeyOptional}
        onCompleted={() => {
          setOpen(false);
        }}
      />
    </AppDialog>
  );
}
