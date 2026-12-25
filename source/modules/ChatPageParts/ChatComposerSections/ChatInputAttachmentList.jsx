import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatPage.jsx";
import { renderAttachmentFile } from "../ChatComposerHandlers/renderAttachmentFile.jsx";
import { InfoCircleIcon } from "../../icons/InfoCircleIcon.jsx";
import { Trans } from "@lingui/react";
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
  showEstimatedCost2: showEstimatedCost,
  draftAttachments,
  pendingUploads,
  uploadProgressByFile,
  failedUploads,
}) {
  return (
    <div inert={inert} className={inert ? "opacity-50" : ""}>
      {draftAttachments.length ? (
        <WrappingRow
          data-element-id="chat-input-attachment-list"
          align="center"
          justify="start"
          gap="2"
          mb="2"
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
                showEstimatedCost2: showEstimatedCost,
                draftAttachments,
                pendingUploads,
                uploadProgressByFile,
                failedUploads,
              },
              draftAttachment,
              index,
            ),
          )}
        </WrappingRow>
      ) : null}
      {isMessageSplitEnabled && (content || "").indexOf("\n----") > -1 ? (
        <div className="w-full antialiased dark:text-white text-slate-900 p-3 mb-2 bg-white dark:bg-[--main-dark-color] rounded-xl ring-inset ring-1 ring-slate-400 dark:ring-slate-600 justify-start inline-flex gap-2">
          <InfoCircleIcon className="w-5 h-5 flex-shrink-0" />
          <Column gap="1">
            <Stack textSize="sm" weight="semibold" className="leading-5">
              <Trans
                id="A8sVYP"
                /* {0} messages will be queued */ values={{
                  0: splitQueuedContent(content).queueItems?.length + 1 || 0,
                }}
              />{" "}
              <button
                data-element-id="chat-input-queue-disable-button"
                onClick={() => setIsMessageSplitEnabled(false)}
                className="dark:text-red-500 text-red-600 font-semibold hover:underline"
              >
                (<Trans id="cO9-2L" /* Disable */ />)
              </button>
            </Stack>
            <Stack textSize="sm" weight="normal" className="leading-5">
              <Trans
                id="7fH3I5" /* Tip: Use exactly 4 dashes "----" as the separator to queue more than one message in one go... */
              />
            </Stack>
          </Column>
        </div>
      ) : null}
    </div>
  );
}
