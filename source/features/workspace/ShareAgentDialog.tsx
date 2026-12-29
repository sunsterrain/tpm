import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { ShareAgent } from "../agents/ShareAgent.tsx";
import type { Agent } from "../../shared/types";

interface ShareAgentDialogProps {
  character: Agent | null;
  onClose: () => void;
  onOpenManageSharedLinks: (shareType?: string) => void;
}

/** Shares one agent; open while an agent is given. */
export function ShareAgentDialog({
  character,
  onClose,
  onOpenManageSharedLinks,
}: ShareAgentDialogProps) {
  return (
    <AppDialog
      data-element-id="share-character-dialog"
      size="lg"
      open={!!character}
      setOpen={onClose}
    >
      <ShareAgent
        character={character!}
        onOpenManageSharedLinks={() => {
          onClose();
          onOpenManageSharedLinks();
        }}
        showManageSharedLinks={!!onOpenManageSharedLinks}
      />
    </AppDialog>
  );
}
