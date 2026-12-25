import { DividedColumn } from "../../../shared/ui/common/DividedColumn.jsx";
import { ChatFileListRow, ChatFileIconTile, ChatFileSize } from "./ChatFileActionsElements.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { GrowingTextColumn } from "../../../shared/ui/text/GrowingTextColumn.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { i18n } from "@lingui/core";
import { formatBytes } from "../../../shared/utils/text.js";
import { Row } from "../../../shared/ui/Row.jsx";

export function ChatFilesList({
  visibleFiles,
  openFileMessage,
  internalFileHint,
  getCenteredRowNode,
  renderText,
  renderMenu,
}) {
  return (
    <DividedColumn>
      {visibleFiles.map((attachment) => (
        <ChatFileListRow
          data-element-id="chat-files-item"
          data-element-key={attachment.key}
          key={attachment.key}
        >
          <button
            type="button"
            className={joinClassNames(
              "py-2 px-2 flex items-center gap-3 flex-1 min-w-0",
              attachment.internal ? "cursor-default" : "",
            )}
            onClick={() => openFileMessage(attachment)}
            {...(attachment.internal
              ? {
                  "data-tooltip-id": "global",
                  "data-tooltip-content": internalFileHint,
                }
              : {})}
          >
            <ChatFileIconTile>
              {getCenteredRowNode(attachment, {
                iconClassName: "w-4 h-4 text-slate-500 dark:text-slate-400",
              })}
            </ChatFileIconTile>
            <GrowingTextColumn layout="start" gap="0.5">
              <Text weight="medium" scale="sm" truncate>
                {attachment.metadata?.name ||
                  i18n._({
                    id: "MZLSHw" /* attachment */,
                  })}
              </Text>
              <ChatFileSize>{formatBytes(attachment.metadata?.size || 0)}</ChatFileSize>
            </GrowingTextColumn>
          </button>
          {attachment.internal ? null : (
            <Row gap="1" px="2">
              {renderText(attachment, "p-2")}
              {renderMenu(
                attachment,
                "hover:bg-slate-900/10 dark:hover:bg-white/10 active:bg-slate-900/15 dark:active:bg-white/15",
              )}
            </Row>
          )}
        </ChatFileListRow>
      ))}
    </DividedColumn>
  );
}
