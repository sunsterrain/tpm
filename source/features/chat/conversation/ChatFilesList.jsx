import { ChatFileOpenButton } from "./ChatFilesListElements.jsx";
import { DividedColumn } from "../../../shared/ui/common/DividedColumn.jsx";
import { ChatFileListRow, ChatFileIconTile, ChatFileSize } from "./ChatFileActionsElements.jsx";
import { GrowingTextColumn } from "../../../shared/ui/text/GrowingTextColumn.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { i18n } from "@lingui/core";
import { formatBytes } from "../../../shared/utils/text.ts";
import { Row } from "../../../shared/ui/Row.jsx";

export function ChatFilesList({
  visibleFiles,
  openFileMessage,
  internalFileHint,
  renderThumbnail,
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
          <ChatFileOpenButton
            readOnly={attachment.internal}
            onClick={() => openFileMessage(attachment)}
            {...(attachment.internal
              ? {
                  "data-tooltip-id": "global",
                  "data-tooltip-content": internalFileHint,
                }
              : {})}
          >
            <ChatFileIconTile>
              {renderThumbnail(attachment, {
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
          </ChatFileOpenButton>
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
