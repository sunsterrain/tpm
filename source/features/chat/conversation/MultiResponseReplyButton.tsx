import { useState } from "react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { EmbeddedChatInput } from "../../attachments/EmbeddedChatInput.tsx";
import { ReplyIcon } from "../../../shared/icons/ReplyIcon.tsx";
import { Trans } from "@lingui/react";
import { MultiResponseReplyButtonFrame } from "./MultiResponseReplyButtonFrame.tsx";

export function MultiResponseReplyButton({ onSend }: { onSend: (value: string) => void }) {
  const [showDocumentUploadAndTextInput, setShowDocumentUploadAndTextInput] = useState(false);
  return (
    <Stack mt="2">
      {showDocumentUploadAndTextInput ? (
        <EmbeddedChatInput
          onSend={(event) => {
            onSend(event);
            setShowDocumentUploadAndTextInput(false);
          }}
        />
      ) : (
        <MultiResponseReplyButtonFrame
          icon={<ReplyIcon />}
          data-element-id="multi-response-reply-button"
          onClick={() => setShowDocumentUploadAndTextInput(true)}
        >
          <Trans id="ImOQa9" /* Reply */ />
        </MultiResponseReplyButtonFrame>
      )}
    </Stack>
  );
}
