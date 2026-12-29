import { tooltip } from "../../../shared/ui/tooltip.ts";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.tsx";
import {
  ChatFileCard,
  AttachmentSection,
  ChatFileTypeMark,
  ChatFileOverlay,
} from "./ChatFileActionsElements.tsx";
import { isMediaMimeType } from "./chatFilesPanelHelpers.ts";
import { TruncatedCaption } from "../../../shared/ui/text/TruncatedCaption.tsx";
import { i18n } from "@lingui/core";
import { formatBytes } from "../../../shared/utils/text.ts";
import { Text } from "../../../shared/ui/Text.tsx";
import type { Attachment } from "../../../shared/types";
import type { ReactNode } from "react";

interface ChatFilesGridProps {
  visibleFiles: Record<string, any>[];
  openFileMessage: (attachment: Attachment) => void;
  internalFileHint: string;
  renderThumbnail: (attachment: Attachment, value: { iconClassName: string }) => ReactNode;
  renderText: (attachment: Attachment, textClassName?: string | undefined) => ReactNode;
  renderMenu: (attachment: Attachment, className: string) => ReactNode;
}

export function ChatFilesGrid({
  visibleFiles,
  openFileMessage,
  internalFileHint,
  renderThumbnail,
  renderText,
  renderMenu,
}: ChatFilesGridProps) {
  return (
    <ResponsiveGrid
      columns={{
        base: 3,
        sm: 4,
        md: 5,
      }}
      gap={2}
    >
      {(visibleFiles as Attachment[]).map((attachment) => (
        <ChatFileCard
          data-element-id="chat-files-item"
          data-element-key={attachment.key}
          cursor={attachment.internal ? "default" : "pointer"}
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
          {renderThumbnail(attachment, {
            iconClassName: "w-8 h-8 text-slate-400 dark:text-slate-500",
          })}
          {isMediaMimeType(attachment.metadata?.type!) ? null : (
            <AttachmentSection>
              <TruncatedCaption weight="medium" tone="heading">
                {attachment.metadata?.name ||
                  i18n._({
                    id: "MZLSHw" /* attachment */,
                  })}
              </TruncatedCaption>
              {attachment.internal ? (
                <TruncatedCaption>{formatBytes(attachment.metadata!.size!)}</TruncatedCaption>
              ) : null}
            </AttachmentSection>
          )}
          {attachment.internal ? null : (
            <>
              <ChatFileTypeMark>{renderText(attachment)}</ChatFileTypeMark>
              <ChatFileOverlay>
                <Text tone="white" scale="xs" truncate>
                  {attachment.metadata?.name || ""}
                </Text>
                {renderMenu(attachment, "text-white hover:bg-white/20 active:bg-white/30 shrink-0")}
              </ChatFileOverlay>
            </>
          )}
        </ChatFileCard>
      ))}
    </ResponsiveGrid>
  );
}
