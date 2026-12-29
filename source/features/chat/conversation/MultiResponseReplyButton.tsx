import { useState } from "react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { EmbeddedChatInput } from "../../attachments/EmbeddedChatInput.tsx";
import { ReplyIcon } from "../../../shared/icons/ReplyIcon.tsx";
import { Trans } from "@lingui/react";
import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

function MultiResponseReplyButtonFrame(props: ButtonProps) {
  return (
    <Button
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
      {...props}
    />
  );
}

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
