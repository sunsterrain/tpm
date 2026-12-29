import type { ComponentProps, ReactNode, RefObject } from "react";

import { joinClassNames } from "../../../../shared/utils/joinClassNames.ts";
import { PinFilledIcon } from "../../../../shared/icons/PinFilledIcon.tsx";
import { LabeledCheckbox } from "../../../../shared/ui/LabeledCheckbox.tsx";
import { IncompleteResponseNotice } from "../MessageContent.tsx";
import {
  SearchSourcesPopover,
  ResponseTruncatedNotice,
  ArtifactErrorBoundary,
} from "../../../artifacts/ArtifactCardsAndSearchSources.tsx";

import type { Message, Attachment } from "../../../../shared/types";

interface ResponseBlockProps {
  message: Message;
  contentWidth: string | number;
  isPinned?: boolean;
  isThinkingOnly: boolean;
  showAvatar: boolean;
  invisibleAvatar?: boolean;
  avatar: ReactNode;
  actions: ReactNode;
  selectMode?: boolean;
  selected: boolean;
  onResponseSelected?: (value: { messageUUID: string; selected: boolean }) => void;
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
        className={`${(showAvatar && !selectMode) || selectMode ? "ps-12" : "ps-2"} ${message.contextClearedAt && !selectMode ? "opacity-50" : ""} ${selectMode ? "cursor-pointer" : ""} ${selectMode ? "" : "rounded-2xl"}`}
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
          <div
            className="absolute z-10 top-2 start-2"
            data-element-id="response-select-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <LabeledCheckbox
              data-element-id="response-select-checkbox"
              checked={selected}
              onChange={toggleSelected}
              containerClassName="relative z-10"
            />
          </div>
        ) : null}
        {isPinned && (
          <PinFilledIcon
            className="w-5 h-5 me-2 text-yellow-500 absolute end-1 -top-2.5 rotate-45"
            data-element-id="push-pin-symbol"
          />
        )}
        {!showAvatar || invisibleAvatar || selectMode ? null : (
          <div data-element-id="chat-avatar-container" className="absolute top-2 start-2">
            {avatar}
          </div>
        )}
        {actions}
        <div ref={contentRef} className="w-full">
          {children}
        </div>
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

type ResponseBlockCardProps = Omit<
  ComponentProps<"div">,
  "selectMode" | "selected" | "isPinned" | "highlightOnHover" | "style"
> & {
  selectMode?: boolean;
  selected: boolean;
  isPinned?: boolean;
  highlightOnHover: boolean;
  style?: { maxWidth: string | number };
};

function ResponseBlockCard({
  selectMode,
  selected,
  isPinned,
  highlightOnHover,
  className,
  ...props
}: ResponseBlockCardProps) {
  return (
    <div
      className={`relative mx-auto py-2 group transition-all pe-2 ${joinClassNames(
        "response-block scroll-mt-32",
        selectMode && selected
          ? "bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-50 dark:hover:bg-blue-900/20"
          : "",
        isPinned
          ? "bg-yellow-50 hover:bg-yellow-50 dark:bg-opacity-10 dark:bg-yellow-300 is-pinned my-6"
          : highlightOnHover
            ? "hover:bg-[rgba(0,0,0,0.02)] dark:hover:bg-white/5"
            : "",
      )} ${className ?? ""}`}
      {...props}
    />
  );
}
