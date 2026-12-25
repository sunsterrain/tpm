import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";

import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatPage.jsx";
import { renderAttachmentFile } from "../ChatComposerHandlers/renderAttachmentFile.jsx";
import { InfoCircleIcon } from "../../icons/InfoCircleIcon.jsx";
import { Trans } from "@lingui/react";

import { WrappingAttachmentRow } from "../../components/layout/WrappingAttachmentRow.jsx";
import {
  ChatInputQueueDisableButton,
  MessagesWillBeQueuedSection,
} from "./ChatInputAttachmentListElements.jsx";
export function ChatInputAttachmentList({
  allowToShowCostEstimation,
  focusTextInput,
  splitQueuedContent,
  chatFeatures,
  content,
  edittingIndex,
  fallbackModel,
  isMessageSplitEnabled,
  handleMessageContentUpdate,
  inert,
  modelInfo,
  chatUploadsRef,
  textInputRef,
  setIsMessageSplitEnabled,
  setDraftAttachments,
  setPendingUploads,
  showEstimatedCost,
  draftAttachments,
  pendingUploads,
  uploadProgressByFile,
  failedUploads,
}) {
  return (
    <div inert={inert} className={inert ? "opacity-50" : ""}>
      {draftAttachments.length ? (
        <WrappingAttachmentRow
          data-element-id="chat-input-attachment-list"
          className={joinClassNames()}
        >
          {draftAttachments.map((draftAttachment, index) =>
            renderAttachmentFile(
              {
                allowToShowCostEstimation,
                focusTextInput,
                chatFeatures,
                content,
                edittingIndex,
                fallbackModel,
                handleMessageContentUpdate,
                modelInfo,
                chatUploadsRef,
                textInputRef,
                setDraftAttachments,
                setPendingUploads,
                showEstimatedCost,
                draftAttachments,
                pendingUploads,
                uploadProgressByFile,
                failedUploads,
              },
              draftAttachment,
              index,
            ),
          )}
        </WrappingAttachmentRow>
      ) : null}
      {isMessageSplitEnabled && (content || "").indexOf("\n----") > -1 ? (
        <MessagesWillBeQueuedSection>
          <InfoCircleIcon className="w-5 h-5 flex-shrink-0" />
          <Column gap="1">
            <Stack textSize="sm" weight="semibold" leading="5">
              <Trans
                id="A8sVYP"
                /* {0} messages will be queued */ values={{
                  0: splitQueuedContent(content).queueItems?.length + 1 || 0,
                }}
              />{" "}
              <ChatInputQueueDisableButton
                data-element-id="chat-input-queue-disable-button"
                onClick={() => setIsMessageSplitEnabled(false)}
              >
                (<Trans id="cO9-2L" /* Disable */ />)
              </ChatInputQueueDisableButton>
            </Stack>
            <Stack textSize="sm" weight="normal" leading="5">
              <Trans
                id="7fH3I5" /* Tip: Use exactly 4 dashes "----" as the separator to queue more than one message in one go... */
              />
            </Stack>
          </Column>
        </MessagesWillBeQueuedSection>
      ) : null}
    </div>
  );
}
