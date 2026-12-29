import { LabeledCheckbox } from "../../../../shared/ui/LabeledCheckbox.tsx";
import { IncompleteResponseNotice } from "../MessageContent.tsx";
import {
  SearchSourcesPopover,
  ResponseTruncatedNotice,
  ArtifactErrorBoundary,
} from "../../../artifacts/ArtifactCardsAndSearchSources.tsx";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import { Box } from "../../../../shared/ui/Box.tsx";
import {
  PushPinSymbolPinFilledIcon,
  ResponseBlockCard,
  ResponseSelectPanel,
} from "./ResponseBlockElements.tsx";
import type { Message, Attachment } from "../../../../shared/types";
import type { ReactNode, RefObject } from "react";

interface ResponseBlockProps {
  message: Message;
  contentWidth: string | number;
  isPinned: boolean;
  isThinkingOnly: boolean;
  showAvatar: boolean;
  invisibleAvatar: boolean;
  avatar: ReactNode;
  actions: ReactNode;
  selectMode: boolean;
  selected: boolean;
  onResponseSelected: (value: { messageUUID: string; selected: boolean }) => void;
  contentRef: (node: Element | null | undefined) => any;
  containerRef: RefObject<HTMLDivElement | null>;
  webSearchSources: any[];
  fileAttachments: Attachment[];
  truncationReason: "thinking" | "context-window" | "answer" | "no-answer" | null;
  isTruncated: boolean;
  children: ReactNode;
}

/** The frame around a message: selection, pin, avatar, action bar, notices and the sources popover. */
export function ResponseBlock({
  message,
  contentWidth,
  isPinned,
  isThinkingOnly,
  showAvatar,
  invisibleAvatar,
  avatar,
  actions,
  selectMode,
  selected,
  onResponseSelected,
  contentRef,
  containerRef,
  webSearchSources,
  fileAttachments,
  truncationReason,
  isTruncated,
  children,
}: ResponseBlockProps) {
  const toggleSelected = () =>
    onResponseSelected?.({ messageUUID: message.uuid, selected: !selected });
  return (
    <ArtifactErrorBoundary>
      <ResponseBlockCard
        data-element-id="response-block"
        data-element-key={message.uuid}
        data-message-role={message.role}
        ps={(showAvatar && !selectMode) || selectMode ? "12" : "2"}
        opacity={message.contextClearedAt && !selectMode ? "half" : undefined}
        cursor={selectMode ? "pointer" : undefined}
        rounded={selectMode ? undefined : "2xl"}
        selectMode={selectMode}
        selected={selected}
        isPinned={isPinned}
        highlightOnHover={!isThinkingOnly}
        style={{
          maxWidth: contentWidth,
        }}
        onClick={selectMode ? toggleSelected : undefined}
      >
        {selectMode ? (
          <ResponseSelectPanel
            data-element-id="response-select-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <LabeledCheckbox
              data-element-id="response-select-checkbox"
              checked={selected}
              onChange={toggleSelected}
              containerClassName="relative z-10"
            />
          </ResponseSelectPanel>
        ) : null}
        {isPinned && <PushPinSymbolPinFilledIcon data-element-id="push-pin-symbol" />}
        {!showAvatar || invisibleAvatar || selectMode ? null : (
          <Box data-element-id="chat-avatar-container" position="absolute" edge="top2" start="2">
            {avatar}
          </Box>
        )}
        {actions}
        <Stack ref={contentRef} fullWidth>
          {children}
        </Stack>
        {truncationReason ? <ResponseTruncatedNotice reason={truncationReason} /> : null}
        {isTruncated && message.finish === "incomplete" ? <IncompleteResponseNotice /> : null}
      </ResponseBlockCard>
      {webSearchSources.length > 0 || fileAttachments.length > 0 ? (
        <SearchSourcesPopover
          containerRef={containerRef}
          webSearchSources={webSearchSources}
          fileAttachments={fileAttachments}
        />
      ) : null}
    </ArtifactErrorBoundary>
  );
}
