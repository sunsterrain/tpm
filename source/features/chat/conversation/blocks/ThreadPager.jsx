import { ChevronRightIcon } from "../../../../shared/icons/ChevronRightIcon.jsx";
import { ResponseFooterRow } from "./ResponseBlockElements.jsx";

/** Steps through the earlier versions of a message. */
export function ThreadPager({ message, threadIndex, disabled, onSetMessageThreadIndex }) {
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
        <ChevronRightIcon className="w-4 h-4 rotate-180" />
      </button>{" "}
      <span>
        {threadIndex + 1}
        {" / "}
        {message.threads.length + 1}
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
    </ResponseFooterRow>
  );
}
