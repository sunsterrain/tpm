import * as React from "react";
import { Stack } from "../../components/ui/Stack.jsx";
import { DocumentUploadAndTextInput } from "../../attachments/DocumentUploadAndTextInput.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { ReplyIcon } from "../../icons/ReplyIcon.jsx";
import { Trans } from "@lingui/react";
export function MultiResponseReplyButtonView({ onSend }) {
  let [flag, setFlag] = React.useState(false);
  return (
    <Stack mt="2">
      {flag ? (
        <DocumentUploadAndTextInput
          onSend={(event) => {
            onSend(event);
            setFlag(false);
          }}
        />
      ) : (
        <Button
          data-element-id="multi-response-reply-button"
          onClick={() => setFlag(true)}
          weight="semibold"
          layout="inlineRow"
          gap="2"
          scale="sm"
          disabledCursor
          className="text-gray-500 hover:underline justify-start disabled:hover:no-underline disabled:opacity-50"
        >
          <ReplyIcon />
          <span>
            <Trans id="ImOQa9" />
          </span>
        </Button>
      )}
    </Stack>
  );
}
