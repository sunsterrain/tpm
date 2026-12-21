import * as React from "react";
import { DocumentUploadAndTextInput } from "../../attachments/DocumentUploadAndTextInput.jsx";
import { MultiResponseReplyButton } from "../../components/buttons/MultiResponseReplyButton.jsx";
import { ReplyIcon } from "../../icons/ReplyIcon.jsx";
import { Trans } from "@lingui/react";
export function MultiResponseReplyButtonView({ onSend }) {
  let [flag, setFlag] = React.useState(false);
  return (
    <div className="mt-2">
      {flag ? (
        <DocumentUploadAndTextInput
          onSend={(event) => {
            onSend(event);
            setFlag(false);
          }}
        />
      ) : (
        <MultiResponseReplyButton onClick={() => setFlag(true)}>
          <ReplyIcon />
          <span>
            <Trans id="ImOQa9" />
          </span>
        </MultiResponseReplyButton>
      )}
    </div>
  );
}
