import { useState } from "react";
import { Stack } from "../../components/ui/Stack.jsx";
import { DocumentUploadAndTextInput } from "../../attachments/DocumentUploadAndTextInput.jsx";

import { ReplyIcon } from "../../icons/ReplyIcon.jsx";
import { Trans } from "@lingui/react";
import { MultiResponseReplyButtonFrame } from "./MultiResponseReplyButtonElements.jsx";
export function MultiResponseReplyButton({ onSend }) {
  const [showDocumentUploadAndTextInput, setShowDocumentUploadAndTextInput] =
    useState(false);
  return (
    <Stack mt="2">
      {showDocumentUploadAndTextInput ? (
        <DocumentUploadAndTextInput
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
