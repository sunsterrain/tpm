import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { TimelineEventIcon } from "../../../shared/icons/TimelineEventIcon.tsx";
import { MessageCheckIcon, MessagePauseIcon } from "../../../shared/icons/libraryIcons.ts";
import { Trans } from "@lingui/react";
import { getMessageText } from "../conversation/messageText.ts";
import { QueueCard, QueueRow, QueuedMessage } from "./InputQueueElements.tsx";

export function InputQueue({ inputQueue }: { inputQueue: any[] }) {
  return (
    <QueueCard>
      <SplitRow gap="2">
        <QueueRow>
          <TimelineEventIcon className="w-5 h-5" />
          <span>
            <Trans id="b24kPi" /* Queue */ />
          </span>
        </QueueRow>
      </SplitRow>
      {inputQueue.map((item, index) => (
        <QueuedMessage key={index}>
          {index === 0 ? (
            <MessageCheckIcon className="w-4 h-4 inline" />
          ) : (
            <MessagePauseIcon className="w-4 h-4 inline" />
          )}{" "}
          {getMessageText(item.content)}
        </QueuedMessage>
      ))}
    </QueueCard>
  );
}
