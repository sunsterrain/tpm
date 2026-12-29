import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { DividedColumn } from "../../../shared/ui/common/DividedColumn.tsx";
import { ChatFileListRow, ChatFileIconTile, ChatFileSize } from "./ChatFileActionsElements.tsx";
import { GrowingTextColumn } from "../../../shared/ui/text/GrowingTextColumn.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { i18n } from "@lingui/core";
import { formatBytes } from "../../../shared/utils/text.ts";
import { Row } from "../../../shared/ui/Row.tsx";
import type { Attachment } from "../../../shared/types";
import type { ReactNode, ComponentProps } from "react";

function ChatFileOpenButton({
  readOnly,
  ...props
}: Omit<ComponentProps<"button">, "readOnly"> & { readOnly: boolean }) {
  return (
    <button
      type="button"
      className={joinClassNames(
        "py-2 px-2 flex items-center gap-3 flex-1 min-w-0",
        readOnly ? "cursor-default" : "",
      )}
      {...props}
    />
  );
}

interface ChatFilesListProps {
  visibleFiles: Record<string, any>[];
  openFileMessage: (attachment: Attachment) => void;
  internalFileHint: string;
  renderThumbnail: (attachment: Attachment, value: { iconClassName: string }) => ReactNode;
  renderText: (attachment: Attachment, textClassName: string) => ReactNode;
  renderMenu: (attachment: Attachment, className: string) => ReactNode;
}

export function ChatFilesList({
  visibleFiles,
  openFileMessage,
  internalFileHint,
  renderThumbnail,
  renderText,
  renderMenu,
}: ChatFilesListProps) {
  return (
    <DividedColumn>
      {visibleFiles.map((attachment: any) => (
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
