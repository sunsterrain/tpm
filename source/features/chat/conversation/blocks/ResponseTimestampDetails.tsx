import type { ComponentProps, MouseEventHandler } from "react";

import { Tooltip } from "react-tooltip";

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
        <div className="text-xs text-start">
          {message.createdAt && (
            <div>
              <Trans
                id="Sent at {sentAt}"
                values={{
                  sentAt: createdAtLabel,
                }}
              />
            </div>
          )}
          {message.updatedAt && (
            <div>
              <Trans
                id="Edited at {editedAt}"
                values={{
                  editedAt,
                }}
              />
            </div>
          )}
        </div>
      </Tooltip>
      <Button
        data-element-id="response-timestamp-button"
        id={`message-timestamp-${message.uuid}`}
        className="flex items-center h-full"
        onClick={pinMessageToUrl}
      >
        {message.updatedAt ? (
          <>
            <ChatEditIcon className="w-3 h-3 me-0.5" />
            {formatLocalizedDate(new Date(message.updatedAt), "HH:mm")}
          </>
        ) : (
          formatLocalizedDate(new Date(message.createdAt!), "HH:mm")
        )}
      </Button>
    </TimestampText>
  );
}

function TimestampText(props: ComponentProps<"div">) {
  return (
    <div
      className="text-slate-600 dark:text-slate-400 flex items-center text-xs text-center font-normal h-full leading-none ps-2.5 me-1.5"
      {...props}
    />
  );
}
