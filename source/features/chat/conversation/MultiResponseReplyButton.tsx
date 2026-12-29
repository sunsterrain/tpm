import { useState } from "react";

import { EmbeddedChatInput } from "../../attachments/EmbeddedChatInput.tsx";
import { ReplyIcon } from "../../../shared/icons/ReplyIcon.tsx";
import { Trans } from "@lingui/react";
import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

function MultiResponseReplyButtonFrame(props: ButtonProps) {
  return (
    <Button
      className="font-semibold inline-flex items-center gap-2 text-sm disabled:cursor-default text-gray-500 disabled:opacity-50 justify-start hover:underline disabled:hover:no-underline"
      {...props}
    />
  );
}

export function MultiResponseReplyButton({ onSend }: { onSend: (value: string) => void }) {
  const [showDocumentUploadAndTextInput, setShowDocumentUploadAndTextInput] = useState(false);
  return (
    <div className="mt-2">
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
          <Trans id="Reply" />
        </MultiResponseReplyButtonFrame>
      )}
    </div>
  );
}
