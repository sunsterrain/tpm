import { ChevronRightIcon } from "../../../../shared/icons/ChevronRightIcon.tsx";

import type { Message } from "../../../../shared/types";

interface ThreadPagerProps {
  message: Message;
  threadIndex: number;
  disabled: any;
  onSetMessageThreadIndex?: (value: { message: Message; threadIndex: number }) => void;
}

/** Steps through the earlier versions of a message. */
export function ThreadPager({
  message,
  threadIndex,
  disabled,
  onSetMessageThreadIndex,
}: ThreadPagerProps) {
  const isLocked = disabled || message.contextClearedAt;
  return (
    <div
      className={`flex items-center justify-start gap-1 text-sm mt-2 text-gray-500 -ms-10 sm:ms-0 ${isLocked ? "pointer-events-none" : ""} ${isLocked ? "opacity-50" : ""}`}
    >
      <button
        data-element-id="response-thread-previous-button"
        type="button"
        onClick={() =>
          onSetMessageThreadIndex?.({
            message,
            threadIndex: threadIndex - 1,
          })
        }
        disabled={isLocked}
      >
        <ChevronRightIcon className="w-4 h-4 rotate-180" />
      </button>{" "}
      <span>
        {threadIndex + 1}
        {" / "}
        {message.threads!.length + 1}
      </span>
      <button
        data-element-id="response-thread-next-button"
        type="button"
        disabled={isLocked}
        onClick={() =>
          onSetMessageThreadIndex?.({
            message,
            threadIndex,
          })
        }
      >
        <ChevronRightIcon className="w-4 h-4" />
      </button>{" "}
    </div>
  );
}
