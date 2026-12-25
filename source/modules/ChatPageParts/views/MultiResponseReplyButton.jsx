import { useState } from "react";
import { Stack } from "../../components/ui/Stack.jsx";
import { DocumentUploadAndTextInput } from "../../attachments/DocumentUploadAndTextInput.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { ReplyIcon } from "../../icons/ReplyIcon.jsx";
import { Trans } from "@lingui/react";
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
        <Button
          data-element-id="multi-response-reply-button"
          onClick={() => setShowDocumentUploadAndTextInput(true)}
          weight="semibold"
          layout="inlineRow"
          gap="2"
          scale="sm"
          disabledCursor
          tone="captionGray"
          fadedWhenDisabled
          justify="start"
          underlineOnHover
          className="disabled:hover:no-underline"
        >
          <ReplyIcon />
          <span>
            <Trans id="ImOQa9" /* Reply */ />
          </span>
        </Button>
      )}
    </Stack>
  );
}
