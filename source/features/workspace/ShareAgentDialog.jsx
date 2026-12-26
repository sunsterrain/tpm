import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { ShareAgent } from "../agents/ShareAgent.jsx";

/** Shares one agent; open while an agent is given. */
export function ShareAgentDialog({ character, onClose, onOpenManageSharedLinks }) {
  return (
    <AppDialog
      data-element-id="share-character-dialog"
      size="lg"
      open={!!character}
      setOpen={onClose}
    >
      <ShareAgent
        character={character}
        onOpenManageSharedLinks={() => {
          onClose();
          onOpenManageSharedLinks();
        }}
        showManageSharedLinks={!!onOpenManageSharedLinks}
      />
    </AppDialog>
  );
}
