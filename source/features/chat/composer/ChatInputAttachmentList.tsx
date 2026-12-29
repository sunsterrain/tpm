import type { ComponentProps, Key } from "react";
import {
  useWorkspaceOptions,
  useComposerModel,
  useComposerDraft,
} from "./context/composerContexts.ts";

import { renderAttachmentFile } from "./actions/renderAttachmentFile.tsx";
import { InfoCircleIcon } from "../../../shared/icons/InfoCircleIcon.tsx";
import { Trans } from "@lingui/react";
import { WrappingAttachmentRow } from "../../../shared/ui/layout/WrappingAttachmentRow.tsx";
import { Button } from "../../../shared/ui/Button.tsx";

function MessagesWillBeQueuedSection(props: ComponentProps<"div">) {
  return (
    <div
      className="ring-1 ring-slate-400 dark:ring-slate-600 text-slate-900 dark:text-white bg-white dark:bg-[--main-dark-color] inline-flex justify-start gap-2 w-full p-3 rounded-xl mb-2 antialiased ring-inset"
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
    <div inert={inert} className={inert ? "opacity-50" : ""}>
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
          <InfoCircleIcon className="w-5 h-5 flex-shrink-0" />
          <div className="flex flex-col gap-1">
            <div className="text-sm font-semibold leading-5">
              <Trans
                id="{0, plural, one {# message will be queued} other {# messages will be queued}}"
                values={{
                  0: splitQueuedContent(draftContent).queueItems?.length + 1 || 0,
                }}
              />{" "}
              <Button
                className="font-semibold text-red-600 hover:underline dark:text-red-500"
                data-element-id="chat-input-queue-disable-button"
                onClick={() => setIsMessageSplitEnabled(false)}
              >
                (<Trans id="Disable" />)
              </Button>
            </div>
            <div className="text-sm font-normal leading-5">
              <Trans
                id={
                  'Tip: Use exactly 4 dashes "----" as the separator to queue more than one message in one go.'
                }
              />
            </div>
          </div>
        </MessagesWillBeQueuedSection>
      ) : null}
    </div>
  );
}
