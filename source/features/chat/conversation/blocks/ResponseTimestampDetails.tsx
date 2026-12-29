import type { MouseEventHandler } from "react";
import { TimestampText } from "./ResponseTimestampMenuElements.tsx";
import { Tooltip } from "react-tooltip";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import { Trans } from "@lingui/react";
import { Button } from "../../../../shared/ui/Button.tsx";
import { ChatEditIcon } from "../../../../shared/icons/ChatEditIcon.tsx";
import { formatLocalizedDate } from "../../../../shared/utils/formatLocalizedDate.ts";
import type { Message } from "../../../../shared/types";

interface ResponseTimestampDetailsProps {
  message: Message;
  createdAtLabel: string | null;
  editedAt: string | null;
  pinMessageToUrl: MouseEventHandler<HTMLButtonElement>;
}

export function ResponseTimestampDetails({
  message,
  createdAtLabel,
  editedAt,
  pinMessageToUrl,
}: ResponseTimestampDetailsProps) {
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
            <ChatEditIcon size="3" me="0.5" />
            {formatLocalizedDate(new Date(message.updatedAt), "HH:mm")}
          </>
        ) : (
          formatLocalizedDate(new Date(message.createdAt!), "HH:mm")
        )}
      </Button>
    </TimestampText>
  );
}
