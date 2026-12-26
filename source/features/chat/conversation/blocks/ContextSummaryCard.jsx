import { tooltip } from "../../../../shared/ui/tooltip.js";
import { joinClassNames } from "../../../../shared/utils/joinClassNames.js";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import {
  SummarizingSpinner,
  ContextSummaryIcon,
  ContextSummaryHeading,
  ContextSummaryText,
} from "./ConversationMessagesElements.jsx";
import { Trans } from "@lingui/react";
import { MessageItem } from "../MessageContent.jsx";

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
}) {
  return (
    <div
      data-element-id="context-summary-divider"
      data-element-key={message.uuid}
      className={joinClassNames(
        "relative group response-block text-xs text-gray-400 text-start p-2 dark:border-zinc-700 dark:text-zinc-500 hover:bg-gray-50 dark:hover:bg-gray-900 mx-auto my-2",
      )}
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
              <button
                data-element-id="response-collapse-raw-button"
                onClick={() => setShowRaw(false)}
                className="underline font-normal"
              >
                <Trans id="-53zPu" /* (Collapse) */ />
              </button>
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
    </div>
  );
}
