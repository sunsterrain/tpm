import * as React from "react";
import { Stack } from "../../components/ui/Stack.jsx";
import { DocumentUploadAndTextInput } from "../../attachments/DocumentUploadAndTextInput.jsx";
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
        <button
          data-element-id="multi-response-reply-button"
          onClick={() => setFlag(true)}
          className="text-gray-500 font-semibold hover:underline text-sm inline-flex items-center justify-start gap-2 disabled:hover:no-underline disabled:opacity-50 disabled:cursor-default"
        >
          <ReplyIcon />
          <span>
            <Trans id="ImOQa9" />
          </span>
        </button>
      )}
    </Stack>
  );
}
