import { useChatPageActions, useChatSession, useChatPanels } from "./context/composerContexts.js";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { ShareArtifact } from "../sharing/ShareArtifact.jsx";

/** Share something a plugin made in this chat. */
export function ShareArtifactDialog() {
  const { onOpenManageSharedLinks } = useChatPageActions();
  const { chatTitle } = useChatSession();
  const { pluginInputRequest, setPluginInputRequest } = useChatPanels();
  const closeDialog = () => setPluginInputRequest(null);
  return (
    <AppDialog
      data-element-id="chat-share-artifact-dialog"
      open={!!pluginInputRequest}
      setOpen={(open) => {
        if (!open) {
          closeDialog();
        }
      }}
      size="lg"
    >
      {pluginInputRequest ? (
        <ShareArtifact
          source={pluginInputRequest.source}
          inputParams={pluginInputRequest.inputParams}
          chatTitle={chatTitle}
          onOpenManageSharedLinks={
            onOpenManageSharedLinks
              ? (shareType) => {
                  closeDialog();
                  onOpenManageSharedLinks(shareType);
                }
              : undefined
          }
          showManageSharedLinks={!!onOpenManageSharedLinks}
        />
      ) : null}
    </AppDialog>
  );
}
