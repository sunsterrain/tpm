import { joinClassNames } from "../../../../shared/utils/joinClassNames.js";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { MessageItem } from "../MessageContent.jsx";

/** Marks the place where the user cleared the context. */
export function ClearContextDivider({
  message,
  contentWidth,
  index,
  setShowRaw,
  showActions,
  onDeleteMessage,
}) {
  return (
    <div
      data-element-id="clear-context-divider"
      data-element-key={message.uuid}
      className={joinClassNames(
        "relative group response-block text-xs text-gray-400 text-center my-10 border-b border-gray-300 p-2 dark:border-zinc-700 dark:text-zinc-500 hover:bg-gray-50 dark:hover:bg-gray-900 mx-auto",
      )}
      style={{
        maxWidth: contentWidth,
      }}
    >
      <Stack weight="semibold">
        <Trans id="CBvQ0G" /* Context cleared */ />
      </Stack>
      <MessageItem
        showCopy={false}
        index={index}
        textContent={""}
        showEdit={false}
        showRawButton={false}
        showPlayButton={false}
        showRaw={false}
        showFork={false}
        setShowRaw={setShowRaw}
        showDeleteButton={showActions}
        onDelete={onDeleteMessage}
        onEditMessage={() => {}}
        onPlay={() => {}}
        showPinArtifact={false}
        message={message}
        onlyShowActions={["delete"]}
      />
    </div>
  );
}
