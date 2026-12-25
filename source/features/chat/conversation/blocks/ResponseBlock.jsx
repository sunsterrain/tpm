import { LabeledCheckbox } from "../../../../shared/ui/LabeledCheckbox.jsx";
import { IncompleteResponseNotice } from "../MessageContent.jsx";
import {
  SearchSourcesPopover,
  ResponseTruncatedNotice,
  ArtifactErrorBoundary,
} from "../../../artifacts/ArtifactCardsAndSearchSources.jsx";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import { joinClassNames } from "../../../../shared/utils/joinClassNames.js";
import { Box } from "../../../../shared/ui/Box.jsx";
import {
  PushPinSymbolPinFilledIcon,
  ResponseBlockCard,
  ResponseSelectPanel,
} from "./ResponseBlockElements.jsx";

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
}) {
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
        className={joinClassNames(
          "response-block scroll-mt-32",
          selectMode && selected
            ? "bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-50 dark:hover:bg-blue-900/20"
            : "",
          isPinned
            ? "bg-yellow-50 hover:bg-yellow-50 dark:bg-opacity-10 dark:bg-yellow-300 is-pinned my-6"
            : !isThinkingOnly
              ? "hover:bg-[rgba(0,0,0,0.02)] dark:hover:bg-white/5"
              : "",
        )}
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
          <Box
            data-element-id="chat-avatar-container"
            position="absolute"
            edge="top2"
            className="start-2"
          >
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
