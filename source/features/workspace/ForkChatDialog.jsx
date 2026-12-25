import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import {
  UnableToCloneConversationSection,
  CloningConversationCenteredActions,
} from "./ChatWorkspaceElements.jsx";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";

export function ForkChatDialog({ isForkingChat, forkError, setIsForkingChat, setForkError }) {
  return (
    <AppDialog
      data-element-id="fork-chat-dialog"
      open={isForkingChat}
      setOpen={() => {}}
      size="lg"
      showCloseButton={false}
    >
      <Stack textAlign="center">
        {forkError ? (
          <>
            <UnableToCloneConversationSection>
              <Trans id="jlkjMY" /* Unable to Clone Conversation */ />
            </UnableToCloneConversationSection>
            <div>
              <Trans
                id="ofDolX"
                /* There is an error while cloning the conversation. <0/>Please try again or contact support... */ components={{
                  0: <br />,
                }}
              />
            </div>
            <Stack mt="5" mtSm="6">
              <ThemedButton
                data-element-id="close-modal-button"
                type="button"
                theme="slate"
                onClick={() => {
                  setIsForkingChat(false);
                  setForkError(null);
                }}
              >
                <Trans id="yz7wBu" /* Close */ />
              </ThemedButton>
            </Stack>
          </>
        ) : (
          <>
            <CloningConversationCenteredActions>
              <LoadingSpinner />
              <span>
                <Trans id="WG6tc6" /* Cloning Conversation... */ />
              </span>
            </CloningConversationCenteredActions>
            <div>
              <Trans
                id="8jBuvz"
                /* Preparing your new conversation from the current chat. <0/> This may take a moment. */ components={{
                  0: <br />,
                }}
              />
            </div>
          </>
        )}
      </Stack>
    </AppDialog>
  );
}
