import { AppDialog } from "../../shared/ui/Dialog.tsx";

import { Trans } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import type { Dispatch, SetStateAction } from "react";

interface ForkChatDialogProps {
  isForkingChat: boolean;
  forkError: string | null;
  setIsForkingChat: Dispatch<SetStateAction<boolean>>;
  setForkError: (value: null) => void;
}

export function ForkChatDialog({
  isForkingChat,
  forkError,
  setIsForkingChat,
  setForkError,
}: ForkChatDialogProps) {
  return (
    <AppDialog
      data-element-id="fork-chat-dialog"
      open={isForkingChat}
      setOpen={() => {}}
      size="lg"
      showCloseButton={false}
    >
      <div className="text-center">
        {forkError ? (
          <>
            <div className="text-xl font-semibold mb-4 text-center">
              <Trans id="Unable to Clone Conversation" />
            </div>
            <div>
              <Trans
                id="There is an error while cloning the conversation. <0/>Please try again or contact support if the problem persists."
                components={{
                  0: <br />,
                }}
              />
            </div>
            <div className="mt-5 sm:mt-6">
              <ThemedButton
                data-element-id="close-modal-button"
                type="button"
                theme="slate"
                onClick={() => {
                  setIsForkingChat(false);
                  setForkError(null);
                }}
              >
                <Trans id="Close" />
              </ThemedButton>
            </div>
          </>
        ) : (
          <>
            <div className="text-center flex items-center justify-center text-xl font-semibold mb-4 gap-4">
              <LoadingSpinner />
              <span>
                <Trans id="Cloning Conversation..." />
              </span>
            </div>
            <div>
              <Trans
                id="Preparing your new conversation from the current chat. <0/> This may take a moment."
                components={{
                  0: <br />,
                }}
              />
            </div>
          </>
        )}
      </div>
    </AppDialog>
  );
}
