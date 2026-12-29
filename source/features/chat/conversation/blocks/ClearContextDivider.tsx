import { Box } from "../../../../shared/ui/Box.tsx";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import { Trans } from "@lingui/react";
import { MessageItem } from "../MessageContent.tsx";
import type { Message } from "../../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface ClearContextDividerProps {
  message: Message;
  contentWidth: string | number;
  index: number;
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
    <Box
      data-element-id="clear-context-divider"
      data-element-key={message.uuid}
      hoverFill="gray-50 | gray-900"
      position="relative"
      padding="2"
      textSize="xs"
      textAlign="center"
      mx="auto"
      my="10"
      borderBottom
      group
      tone="grayFaint"
      line="medium"
      className="response-block dark:border-zinc-700 dark:text-zinc-500"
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
    </Box>
  );
}
