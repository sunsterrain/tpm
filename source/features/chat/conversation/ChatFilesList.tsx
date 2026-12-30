import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { DividedColumn } from "../../../shared/ui/common/DividedColumn.tsx";

import { GrowingTextColumn } from "../../../shared/ui/text/GrowingTextColumn.tsx";

import { i18n } from "@lingui/core";
import { formatBytes } from "../../../shared/utils/text.ts";

import { type ChatFileMenuActions, ChatFileMenu } from "./ChatFileMenu.tsx";
import { ChatFileThumbnail } from "./ChatFileThumbnail.tsx";
import { FileSyncStatusIcon } from "./FileSyncStatusIcon.tsx";
import type { Attachment } from "../../../shared/types";
import type { ComponentProps } from "react";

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
  visibleFiles: Attachment[];
  openFileMessage: (attachment: Attachment) => void;
  internalFileHint: string;
  syncsAttachments: boolean;
  menuActions: ChatFileMenuActions;
}

export function ChatFilesList({
  visibleFiles,
  openFileMessage,
  internalFileHint,
  syncsAttachments,
  menuActions,
}: ChatFilesListProps) {
  return (
    <DividedColumn>
      {visibleFiles.map((attachment) => (
        <ChatFileListRow
          data-element-id="chat-files-item"
          data-element-key={attachment.key}
          key={attachment.key}
        >
          <ChatFileOpenButton
            readOnly={!!attachment.internal}
            onClick={() => openFileMessage(attachment)}
            {...(attachment.internal
              ? {
                  "data-tooltip-id": "global",
                  "data-tooltip-content": internalFileHint,
                }
              : {})}
          >
            <ChatFileIconTile>
              <ChatFileThumbnail
                attachment={attachment}
                iconClassName="w-4 h-4 text-slate-500 dark:text-slate-400"
              />
            </ChatFileIconTile>
            <GrowingTextColumn className="text-start gap-0.5">
              <span className="font-medium text-sm truncate">
                {attachment.metadata?.name || i18n._("attachment")}
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400 truncate whitespace-nowrap">
                {formatBytes(attachment.metadata?.size || 0)}
              </span>
            </GrowingTextColumn>
          </ChatFileOpenButton>
          {attachment.internal ? null : (
            <div className="flex items-center gap-1 px-2">
              <FileSyncStatusIcon
                attachment={attachment}
                syncsAttachments={syncsAttachments}
                className="p-2"
              />
              <ChatFileMenu
                attachment={attachment}
                className="hover:bg-slate-900/10 dark:hover:bg-white/10 active:bg-slate-900/15 dark:active:bg-white/15"
                {...menuActions}
              />
            </div>
          )}
        </ChatFileListRow>
      ))}
    </DividedColumn>
  );
}

function ChatFileListRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-between sm:gap-2 transition-all hover:bg-slate-900/10 active:bg-slate-900/20 dark:hover:bg-white/15 dark:active:bg-white/20 hover:rounded-xl"
      {...props}
    />
  );
}

function ChatFileIconTile(props: ComponentProps<"span">) {
  return (
    <span
      className="flex items-center bg-slate-900/5 dark:bg-white/10 h-9 w-9 shrink-0 rounded-lg overflow-hidden justify-center"
      {...props}
    />
  );
}
