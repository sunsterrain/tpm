import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.jsx";
import {
  ChatFileCard,
  AttachmentSection,
  ChatFileTypeMark,
  ChatFileOverlay,
} from "./ChatFileActionsElements.jsx";
import { isMediaMimeType } from "./chatFilesPanelHelpers.js";
import { TruncatedCaption } from "../../../shared/ui/text/TruncatedCaption.jsx";
import { i18n } from "@lingui/core";
import { formatBytes } from "../../../shared/utils/text.js";
import { Text } from "../../../shared/ui/Text.jsx";

export function ChatFilesGrid({
  visibleFiles,
  openFileMessage,
  internalFileHint,
  getCenteredRowNode,
  renderText,
  renderMenu,
}) {
  return (
    <ResponsiveGrid
      columns={{
        base: 3,
        sm: 4,
        md: 5,
      }}
      gap={2}
    >
      {visibleFiles.map((attachment) => (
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
          data-tooltip-id="global"
          data-tooltip-content={
            attachment.internal ? internalFileHint : attachment.metadata?.name || ""
          }
          key={attachment.key}
        >
          {getCenteredRowNode(attachment, {
            iconClassName: "w-8 h-8 text-slate-400 dark:text-slate-500",
          })}
          {isMediaMimeType(attachment.metadata?.type) ? null : (
            <AttachmentSection>
              <TruncatedCaption weight="medium" tone="heading">
                {attachment.metadata?.name ||
                  i18n._({
                    id: "MZLSHw" /* attachment */,
                  })}
              </TruncatedCaption>
              {attachment.internal ? (
                <TruncatedCaption>{formatBytes(attachment.metadata.size)}</TruncatedCaption>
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
