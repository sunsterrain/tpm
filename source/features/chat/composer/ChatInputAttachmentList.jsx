import {
  useWorkspaceOptions,
  useComposerModel,
  useComposerDraft,
} from "./context/composerContexts.js";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { renderAttachmentFile } from "./actions/renderAttachmentFile.jsx";
import { InfoCircleIcon } from "../../../shared/icons/InfoCircleIcon.jsx";
import { Trans } from "@lingui/react";
import { WrappingAttachmentRow } from "../../../shared/ui/layout/WrappingAttachmentRow.jsx";
import {
  ChatInputQueueDisableButton,
  MessagesWillBeQueuedSection,
} from "./ChatInputAttachmentListElements.jsx";

export function ChatInputAttachmentList() {
  const { allowToShowCostEstimation, chatFeatures } = useWorkspaceOptions();
  const { modelInfo, fallbackModel } = useComposerModel();
  const {
    draftContent,
    handleMessageContentUpdate,
    editingIndex,
    draftAttachments,
    setDraftAttachments,
    pendingUploads,
    setPendingUploads,
    failedUploads,
    uploadProgressByFile,
    chatUploadsRef,
    isMessageSplitEnabled,
    setIsMessageSplitEnabled,
    splitQueuedContent,
    textInputRef,
    focusTextInput,
    inert,
    showEstimatedCost,
  } = useComposerDraft();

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
                content: draftContent,
                editingIndex,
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
      {isMessageSplitEnabled && (draftContent || "").indexOf("\n----") > -1 ? (
        <MessagesWillBeQueuedSection>
          <InfoCircleIcon className="w-5 h-5 flex-shrink-0" />
          <Column gap="1">
            <Stack textSize="sm" weight="semibold" leading="5">
              <Trans
                id="A8sVYP"
                /* {0} messages will be queued */ values={{
                  0: splitQueuedContent(draftContent).queueItems?.length + 1 || 0,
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
