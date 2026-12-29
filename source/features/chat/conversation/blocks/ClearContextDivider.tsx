import { Trans } from "@lingui/react";
import { MessageItem } from "../MessageContent.tsx";
import type { Message } from "../../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface ClearContextDividerProps {
  message: Message;
  contentWidth: string | number;
  index?: number;
  setShowRaw: Dispatch<SetStateAction<boolean>>;
  showActions: boolean;
  onDeleteMessage: ((...args: any[]) => void) | undefined;
}

/** Marks the place where the user cleared the context. */
export function ClearContextDivider({
  message,
  contentWidth,
  index,
  setShowRaw,
  showActions,
  onDeleteMessage,
}: ClearContextDividerProps) {
  return (
    <div
      data-element-id="clear-context-divider"
      data-element-key={message.uuid}
      className="hover:bg-gray-50 dark:hover:bg-gray-900 relative p-2 text-xs text-center mx-auto my-10 border-b group text-gray-400 border-gray-300 response-block dark:border-zinc-700 dark:text-zinc-500"
      style={{
        maxWidth: contentWidth,
      }}
    >
      <div className="font-semibold">
        <Trans id="Context cleared" />
      </div>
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
