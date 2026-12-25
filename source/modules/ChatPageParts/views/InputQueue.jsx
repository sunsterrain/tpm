import { SplitRow } from "../../components/ui/SplitRow.jsx";
import {
  ReactIconsStrokePack_O,
  MessageCheckIcon,
  MessagePauseIcon,
} from "../../icons/ReactIconsStrokePack.jsx";
import { Trans } from "@lingui/react";
import { getMessageText } from "../../ChatUtilities.jsx";

import { QueueCard, QueueRow, QueuedMessage } from "./InputQueueElements.jsx";
export function InputQueue({ inputQueue }) {
  return (
    <QueueCard>
      <SplitRow gap="2">
        <QueueRow>
          <ReactIconsStrokePack_O className="w-5 h-5" />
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
