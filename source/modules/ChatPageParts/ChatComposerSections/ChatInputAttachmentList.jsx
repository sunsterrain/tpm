import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatPage.jsx";
import { renderAttachmentFile } from "../ChatComposerHandlers/renderAttachmentFile.jsx";
import { InfoCircleIcon } from "../../icons/InfoCircleIcon.jsx";
import { Trans } from "@lingui/react";
import { Button } from "../../components/ui/Button.jsx";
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
        <Stack
          ringLine="slate"
          tone="strong"
          fill="main"
          layout="inline"
          justify="start"
          gap="2"
          fullWidth
          padding="3"
          rounded="xl"
          mb="2"
          antialiased
          className="ring-inset"
        >
          <InfoCircleIcon className="w-5 h-5 flex-shrink-0" />
          <Column gap="1">
            <Stack textSize="sm" weight="semibold" leading="5">
              <Trans
                id="A8sVYP"
                /* {0} messages will be queued */ values={{
                  0: splitQueuedContent(content).queueItems?.length + 1 || 0,
                }}
              />{" "}
              <Button
                data-element-id="chat-input-queue-disable-button"
                onClick={() => setIsMessageSplitEnabled(false)}
                weight="semibold"
                tone="red"
                underlineOnHover
                className="dark:text-red-500"
              >
                (<Trans id="cO9-2L" /* Disable */ />)
              </Button>
            </Stack>
            <Stack textSize="sm" weight="normal" leading="5">
              <Trans
                id="7fH3I5" /* Tip: Use exactly 4 dashes "----" as the separator to queue more than one message in one go... */
              />
            </Stack>
          </Column>
        </Stack>
      ) : null}
    </div>
  );
}
