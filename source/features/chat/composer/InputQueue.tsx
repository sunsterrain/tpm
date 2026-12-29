import type { ComponentProps } from "react";

import { TimelineEventIcon } from "../../../shared/icons/TimelineEventIcon.tsx";
import { MessageCheckIcon, MessagePauseIcon } from "../../../shared/icons/libraryIcons.ts";
import { Trans } from "@lingui/react";
import { getMessageText } from "../conversation/messageText.ts";

function QueuedMessage(props: ComponentProps<"div">) {
  return (
    <div
      className="border-gray-200 dark:border-gray-700 rounded text-sm my-1 px-2 py-1 border truncate bg-white dark:bg-gray-900"
      {...props}
    />
  );
}

export function InputQueue({ inputQueue }: { inputQueue: any[] }) {
  return (
    <div className="bg-gray-100 dark:bg-gray-700 space-y-2 p-4 rounded-md shadow-md dark:text-gray-200 text-gray-900 max-w-[200px]">
      <div className="flex justify-between items-center gap-2">
        <div className="flex items-center font-semibold justify-start gap-2 text-gray-500">
          <TimelineEventIcon className="w-5 h-5" />
          <span>
            <Trans id="Queue" />
          </span>
        </div>
      </div>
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
    </div>
  );
}
