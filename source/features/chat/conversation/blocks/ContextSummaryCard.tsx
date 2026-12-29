import { Button } from "../../../../shared/ui/Button.tsx";
import { Box } from "../../../../shared/ui/Box.tsx";
import { tooltip } from "../../../../shared/ui/tooltip.ts";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import {
  SummarizingSpinner,
  ContextSummaryIcon,
  ContextSummaryHeading,
  ContextSummaryText,
} from "./ConversationMessagesElements.tsx";
import { Trans } from "@lingui/react";
import { MessageItem } from "../MessageContent.tsx";
import type { Message, Translate } from "../../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface ContextSummaryCardProps {
  message: Message;
  contentWidth: string | number;
  isSummaryPending: boolean;
  _: Translate;
  showRaw: boolean;
  setShowRaw: Dispatch<SetStateAction<boolean>>;
  index: number;
  showActions: boolean;
  onDeleteMessage: ((...args: any[]) => void) | undefined;
  onEditMessage: ((...args: any[]) => void) | undefined;
}

/** The summary that replaced the older messages in the context. */
export function ContextSummaryCard({
  message,
  contentWidth,
  isSummaryPending,
  _,
  showRaw,
  setShowRaw,
  index,
  showActions,
  onDeleteMessage,
  onEditMessage,
}: ContextSummaryCardProps) {
  return (
    <Box
      data-element-id="context-summary-divider"
      data-element-key={message.uuid}
      hoverFill="gray-50 | gray-900"
      position="relative"
      padding="2"
      textSize="xs"
      textAlign="start"
      mx="auto"
      my="2"
      group
      tone="grayFaint"
      line="dark zinc-700"
      className="response-block dark:text-zinc-500"
      style={{
        maxWidth: contentWidth,
      }}
    >
      <Stack weight="semibold">
        {isSummaryPending ? (
          <>
            <SummarizingSpinner />
            <Trans id="y9yTo2" /* Summarizing context... */ />
          </>
        ) : (
          <span>
            <ContextSummaryIcon />
            <span
              {...tooltip(
                _({
                  id: "QodY4d" /* {0} messages from the begining of the conversation has been condensed into a summary. You... */,
                  values: {
                    0: message.contextSummary?.summarizedMessagesCount || "Some",
                  },
                }),
              )}
            >
              <Trans id="Gn62Xj" /* Context summarized */ />{" "}
            </span>
            {showRaw ? (
              <Button
                data-element-id="response-collapse-raw-button"
                onClick={() => setShowRaw(false)}
                weight="normal"
                underline
              >
                <Trans id="-53zPu" /* (Collapse) */ />
              </Button>
            ) : null}
          </span>
        )}
      </Stack>
      {showRaw && !isSummaryPending ? (
        <div>
          <ContextSummaryHeading>
            <Trans
              id="cJPJA9" /* This is a summary of the early part of the conversation (note: some recent messages above... */
            />
          </ContextSummaryHeading>
          <ContextSummaryText>{message.contextSummary?.content}</ContextSummaryText>
        </div>
      ) : null}
      {isSummaryPending ? null : (
        <MessageItem
          showCopy={false}
          index={index}
          textContent={""}
          showEdit={false}
          showRawButton={true}
          showPlayButton={false}
          showFork={false}
          showRaw={showRaw}
          setShowRaw={setShowRaw}
          showDeleteButton={showActions}
          onDelete={onDeleteMessage}
          onEditMessage={onEditMessage}
          onPlay={() => {}}
          showPinArtifact={false}
          message={message}
          onlyShowActions={["edit", "show-raw", "delete"]}
        />
      )}
    </Box>
  );
}
