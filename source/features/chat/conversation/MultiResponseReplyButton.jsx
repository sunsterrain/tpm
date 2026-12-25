import { useState } from "react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { EmbeddedChatInput } from "../../attachments/EmbeddedChatInput.jsx";
import { ReplyIcon } from "../../../shared/icons/ReplyIcon.jsx";
import { Trans } from "@lingui/react";
import { MultiResponseReplyButtonFrame } from "./MultiResponseReplyButtonFrame.jsx";

export function MultiResponseReplyButton({ onSend }) {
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
          data-element-id="multi-response-reply-button"
          onClick={() => setShowDocumentUploadAndTextInput(true)}
        >
          <ReplyIcon />
          <span>
            <Trans id="ImOQa9" /* Reply */ />
          </span>
        </MultiResponseReplyButtonFrame>
      )}
    </Stack>
  );
}
