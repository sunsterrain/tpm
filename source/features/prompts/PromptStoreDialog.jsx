import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { PromptStore } from "./PromptStore.jsx";

export function PromptStoreDialog({ open, setOpen, onSelected }) {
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
