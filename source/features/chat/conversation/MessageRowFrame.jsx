import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

/**
 * Wrapper of one message in the history. The index and id classes are how search and the message
 * outline find the row. Rows after a message being edited are dimmed, saved duplicates are hidden.
 */
export function MessageRowFrame({ index, messageID, isInvisible, isDimmed, ...props }) {
  return (
    <div
      {...props}
      className={joinClassNames(
        "-mx-2 rounded-lg",
        isInvisible && "opacity-0",
        isDimmed && "opacity-50",
        `message-index-${index}`,
        `message-id-${messageID}`,
      )}
    />
  );
}
