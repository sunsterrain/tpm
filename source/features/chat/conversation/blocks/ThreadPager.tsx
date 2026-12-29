import { ChevronRightIcon } from "../../../../shared/icons/ChevronRightIcon.tsx";
import { ResponseFooterRow } from "./ResponseBlockElements.tsx";
import type { Message } from "../../../../shared/types";

interface ThreadPagerProps {
  message: Message;
  threadIndex: number;
  disabled: any;
  onSetMessageThreadIndex: (value: { message: Message; threadIndex: number }) => void;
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
    <ResponseFooterRow clickThrough={isLocked} opacity={isLocked ? "half" : undefined}>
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
        <ChevronRightIcon size="4" turn="180" />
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
        <ChevronRightIcon size="4" />
      </button>{" "}
    </ResponseFooterRow>
  );
}
