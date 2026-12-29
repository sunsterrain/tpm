import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { LoadingSpinner } from "../../../../shared/icons/LoadingSpinner.tsx";
import { MagicWandIcon } from "../../../../shared/icons/MagicWandIcon.tsx";
import { Button } from "../../../../shared/ui/Button.tsx";

import { tooltip } from "../../../../shared/ui/tooltip.ts";

import { Trans } from "@lingui/react";
import { MessageItem } from "../MessageContent.tsx";
import type { Message, Translate } from "../../../../shared/types";

interface ContextSummaryCardProps {
  message: Message;
  contentWidth: string | number;
  isSummaryPending: boolean;
  translate: Translate;
  showRaw: boolean;
  setShowRaw: Dispatch<SetStateAction<boolean>>;
  index?: number;
  showActions: boolean;
  onDeleteMessage: ((...args: any[]) => void) | undefined;
  onEditMessage: ((...args: any[]) => void) | undefined;
}

/** The summary that replaced the older messages in the context. */
export function ContextSummaryCard({
  message,
  contentWidth,
  isSummaryPending,
  translate,
  showRaw,
  setShowRaw,
  index,
  showActions,
  onDeleteMessage,
  onEditMessage,
}: ContextSummaryCardProps) {
  return (
    <div
      data-element-id="context-summary-divider"
      data-element-key={message.uuid}
      className="hover:bg-gray-50 dark:hover:bg-gray-900 relative p-2 text-xs text-start mx-auto my-2 group text-gray-400 dark:border-zinc-700 response-block dark:text-zinc-500"
      style={{
        maxWidth: contentWidth,
      }}
    >
      <div className="font-semibold">
        {isSummaryPending ? (
          <>
            <LoadingSpinner className="w-4 h-4 inline-block me-1 mb-0.5 text-gray-400 dark:text-gray-500" />
            <Trans id="Summarizing context..." />
          </>
        ) : (
          <span>
            <MagicWandIcon className="w-4 h-4 inline-block me-1 mb-0.5 text-gray-400 dark:text-gray-500" />
            <span
              {...tooltip(
                translate(
                  "{0} messages from the begining of the conversation has been condensed into a summary. You can disable this feature in the app settings.",
                  {
                    0: message.contextSummary?.summarizedMessagesCount || "Some",
                  },
                ),
              )}
            >
              <Trans id="Context summarized" />{" "}
            </span>
            {showRaw ? (
              <Button
                data-element-id="response-collapse-raw-button"
                onClick={() => setShowRaw(false)}
                className="font-normal underline"
              >
                <Trans id="(Collapse)" />
              </Button>
            ) : null}
          </span>
        )}
      </div>
      {showRaw && !isSummaryPending ? (
        <div>
          <ContextSummaryHeading>
            <Trans id="This is a summary of the early part of the conversation (note: some recent messages above this point are intentionally not included in the summary). You can customize the summary by updating the summarizer prompt in the app settings." />
          </ContextSummaryHeading>
          <div className="text-gray-500 dark:text-gray-400 p-4 text-xs text-start mt-2 whitespace-pre-line">
            {message.contextSummary?.content}
          </div>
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
    </div>
  );
}

function ContextSummaryHeading(props: ComponentProps<"div">) {
  return (
    <div
      className="p-2 rounded-md text-xs mt-2 mx-2 border text-gray-500 border-gray-200 bg-gray-50 italic dark:bg-gray-800 dark:border-zinc-600"
      {...props}
    />
  );
}
