import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { TimelineEventIcon } from "../../../shared/icons/TimelineEventIcon.jsx";
import { MessageCheckIcon } from "../../../shared/icons/MessageCheckIcon.jsx";
import { MessagePauseIcon } from "../../../shared/icons/MessagePauseIcon.jsx";
import { Trans } from "@lingui/react";
import { getMessageText } from "../conversation/messageText.js";
import { QueueCard, QueueRow, QueuedMessage } from "./InputQueueElements.jsx";

export function InputQueue({ inputQueue }) {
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
