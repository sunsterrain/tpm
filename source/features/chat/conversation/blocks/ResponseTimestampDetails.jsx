import { TimestampText } from "./ResponseTimestampMenuElements.jsx";
import { Tooltip } from "react-tooltip";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { Button } from "../../../../shared/ui/Button.jsx";
import { ChatEditIcon } from "../../../../shared/icons/ChatEditIcon.jsx";
import { formatLocalizedDate } from "../../../../shared/utils/formatLocalizedDate.js";

export function ResponseTimestampDetails({ message, createdAtLabel, editedAt, pinMessageToUrl }) {
  return (
    <TimestampText>
      <Tooltip
        anchorSelect={`#message-timestamp-${message.uuid}`}
        place="top"
        style={{
          zIndex: 1000,
        }}
      >
        <Stack textSize="xs" textAlign="start">
          {message.createdAt && (
            <div>
              <Trans
                id="SgsNps"
                /* Sent at {sentAt} */ values={{
                  sentAt: createdAtLabel,
                }}
              />
            </div>
          )}
          {message.updatedAt && (
            <div>
              <Trans
                id="F0M4Lo"
                /* Edited at {editedAt} */ values={{
                  editedAt,
                }}
              />
            </div>
          )}
        </Stack>
      </Tooltip>
      <Button
        data-element-id="response-timestamp-button"
        id={`message-timestamp-${message.uuid}`}
        layout="row"
        fullHeight
        onClick={pinMessageToUrl}
      >
        {message.updatedAt ? (
          <>
            <ChatEditIcon className="me-0.5 h-3 w-3" />
            {formatLocalizedDate(new Date(message.updatedAt), "HH:mm")}
          </>
        ) : (
          formatLocalizedDate(new Date(message.createdAt), "HH:mm")
        )}
      </Button>
    </TimestampText>
  );
}
