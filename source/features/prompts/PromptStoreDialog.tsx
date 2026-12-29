import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { PromptStore } from "./PromptStore.tsx";
import type { Dispatch, SetStateAction } from "react";

interface PromptStoreDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  onSelected: (event: string[]) => void;
}

export function PromptStoreDialog({ open, setOpen, onSelected }: PromptStoreDialogProps) {
  return (
    <AppDialog
      data-element-id="prompt-store-dialog"
      open={open}
      setOpen={setOpen}
      size="7xl"
      showCloseButton={false}
      position="top"
    >
      <PromptStore
        onSelected={(event) => {
          onSelected(event);
          setOpen(false);
        }}
      />
    </AppDialog>
  );
}
