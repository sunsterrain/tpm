import type { ComponentProps } from "react";

import { tooltip } from "../../../shared/ui/tooltip.ts";

import { isMediaMimeType } from "./chatFilesPanelHelpers.ts";
import { TruncatedCaption } from "../../../shared/ui/text/TruncatedCaption.tsx";
import { i18n } from "@lingui/core";
import { formatBytes } from "../../../shared/utils/text.ts";

import { type ChatFileMenuActions, ChatFileMenu } from "./ChatFileMenu.tsx";
import { ChatFileThumbnail } from "./ChatFileThumbnail.tsx";
import { FileSyncStatusIcon } from "./FileSyncStatusIcon.tsx";
import type { Attachment } from "../../../shared/types";

interface ChatFilesGridProps {
  visibleFiles: Attachment[];
  openFileMessage: (attachment: Attachment) => void;
  internalFileHint: string;
  syncsAttachments: boolean;
  menuActions: ChatFileMenuActions;
}

export function ChatFilesGrid({
  visibleFiles,
  openFileMessage,
  internalFileHint,
  syncsAttachments,
  menuActions,
}: ChatFilesGridProps) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
      {visibleFiles.map((attachment) => (
        <ChatFileCard
          data-element-id="chat-files-item"
          data-element-key={attachment.key}
          className={attachment.internal ? "cursor-default" : "cursor-pointer"}
          role={attachment.internal ? undefined : "button"}
          tabIndex={attachment.internal ? undefined : 0}
          onClick={() => openFileMessage(attachment)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              openFileMessage(attachment);
            }
          }}
          {...tooltip(attachment.internal ? internalFileHint : attachment.metadata?.name || "")}
          key={attachment.key}
        >
          <ChatFileThumbnail
            attachment={attachment}
            iconClassName="w-8 h-8 text-slate-400 dark:text-slate-500"
          />
          {isMediaMimeType(attachment.metadata?.type!) ? null : (
            <div className="absolute bottom-0 inset-x-0 px-2 pb-2 text-center">
              <span className="block truncate text-xs text-slate-700 dark:text-slate-200 font-medium">
                {attachment.metadata?.name || i18n._("attachment")}
              </span>
              {attachment.internal ? (
                <TruncatedCaption>{formatBytes(attachment.metadata!.size!)}</TruncatedCaption>
              ) : null}
            </div>
          )}
          {attachment.internal ? null : (
            <>
              <ChatFileTypeMark>
                <FileSyncStatusIcon attachment={attachment} syncsAttachments={syncsAttachments} />
              </ChatFileTypeMark>
              <ChatFileOverlay>
                <span className="text-white text-xs truncate">
                  {attachment.metadata?.name || ""}
                </span>
                <ChatFileMenu
                  attachment={attachment}
                  className="text-white hover:bg-white/20 active:bg-white/30 shrink-0"
                  {...menuActions}
                />
              </ChatFileOverlay>
            </>
          )}
        </ChatFileCard>
      ))}
    </div>
  );
}

function ChatFileCard({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`relative rounded-xl overflow-hidden border aspect-square group bg-slate-100 dark:bg-white/10 border-slate-200 dark:border-white/15 ${className ?? ""}`}
      {...props}
    />
  );
}

function ChatFileTypeMark(props: ComponentProps<"div">) {
  return (
    <div
      className="h-6 w-6 flex items-center justify-center absolute rounded-md top-1.5 end-1.5 bg-white/90 dark:bg-black/60"
      {...props}
    />
  );
}

function ChatFileOverlay(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-end justify-between gap-1 absolute p-1.5 transition-opacity opacity-0 bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent group-hover:opacity-100"
      {...props}
    />
  );
}
