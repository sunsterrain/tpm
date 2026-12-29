import { Box } from "../../../shared/ui/Box.tsx";
import {
  useWorkspaceOptions,
  useComposerModel,
  useComposerDraft,
} from "./context/composerContexts.ts";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import { renderAttachmentFile } from "./actions/renderAttachmentFile.tsx";
import { InfoCircleIcon } from "../../../shared/icons/InfoCircleIcon.tsx";
import { Trans } from "@lingui/react";
import { WrappingAttachmentRow } from "../../../shared/ui/layout/WrappingAttachmentRow.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { Key } from "react";

function MessagesWillBeQueuedSection(props: StackProps) {
  return (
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
      {...props}
    />
  );
}

function ChatInputQueueDisableButton(props: ButtonProps) {
  return (
    <Button
      weight="semibold"
      tone="red"
      underlineOnHover
      className="dark:text-red-500"
      {...props}
    />
  );
}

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
    <Box inert={inert} opacity={inert ? "half" : undefined}>
      {draftAttachments.length ? (
        <WrappingAttachmentRow data-element-id="chat-input-attachment-list">
          {draftAttachments.map(
            (
              draftAttachment: string | { metadata?: { memoryBlobURL?: string } | null },
              index: Key,
            ) =>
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
          <InfoCircleIcon size="5" shrinkNone />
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
    </Box>
  );
}
