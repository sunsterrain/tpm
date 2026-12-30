import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import type { Attachment } from "../../../shared/types";
import { AttachmentAndImageViewer } from "../../attachments/AttachmentAndImageViewer.tsx";
import { fetchPresignedText } from "../../attachments/PresignedResourceFetch.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import {
  useComposerDraft,
  useComposerModel,
  useWorkspaceOptions,
} from "./context/composerContexts.ts";

/** A file added to the message that is being written. */
export function DraftAttachment({ attachment, index }: { attachment: Attachment; index: number }) {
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
    textInputRef,
    focusTextInput,
    showEstimatedCost,
  } = useComposerDraft();
  const removeDraft = () =>
    setDraftAttachments(
      draftAttachments.filter(
        (draftAttachment: Attachment, draftIndex: number) => draftIndex !== index,
      ),
    );
  const setIsUploading = (isUploading: boolean) =>
    setPendingUploads((previousUploads: Iterable<string>) => {
      const nextUploads = new Set(previousUploads);
      if (isUploading) nextUploads.add(attachment.id);
      else nextUploads.delete(attachment.id);
      return nextUploads;
    });
  const pasteAsText = async () => {
    let pastedText = attachment.text || "";
    if (!pastedText && attachment.sync?.url) {
      try {
        setIsUploading(true);
        pastedText = await fetchPresignedText(attachment.sync.url);
      } catch (error) {
        console.error("error fetching attachment", error);
        toast.error(i18n._("Error pasting attachment as text"));
        return;
      } finally {
        setIsUploading(false);
      }
    }
    if (
      textInputRef.current?.selectionStart !== undefined &&
      textInputRef.current?.selectionEnd !== undefined
    ) {
      const selectionStart = textInputRef.current?.selectionStart;
      const selectionEnd = textInputRef.current?.selectionEnd;
      handleMessageContentUpdate(
        draftContent.slice(0, selectionStart) + pastedText + draftContent.slice(selectionEnd),
      );
      removeDraft();
      setTimeout(() => {
        focusTextInput(true);
        textInputRef.current?.setSelectionRange(selectionStart, selectionStart + pastedText.length);
      }, 300);
      return;
    }
    handleMessageContentUpdate(pastedText);
    removeDraft();
    if (textInputRef.current) {
      setTimeout(() => {
        focusTextInput(true);
        textInputRef.current?.setSelectionRange(
          textInputRef.current.value.length,
          textInputRef.current.value.length,
        );
        textInputRef.current?.scrollTo?.(0, textInputRef.current.scrollHeight);
      }, 300);
    }
  };
  return (
    <AttachmentAndImageViewer
      attachmentFile={attachment}
      allowPreview={false}
      loading={!!attachment.id && pendingUploads.has(attachment.id)}
      showError={failedUploads.has(attachment.id)}
      uploadProgress={uploadProgressByFile.get(attachment.id)?.progress}
      onRemove={() => {
        chatUploadsRef.current.cancelUpload(attachment);
        removeDraft();
      }}
      onPasteAsText={pasteAsText}
      onRename={
        editingIndex === -1
          ? (name) => {
              setDraftAttachments(
                draftAttachments.map((draftAttachment: Attachment, draftIndex: number) =>
                  draftIndex === index
                    ? {
                        ...draftAttachment,
                        metadata: {
                          ...draftAttachment.metadata,
                          name,
                        },
                      }
                    : draftAttachment,
                ),
              );
            }
          : undefined
      }
      model={fallbackModel}
      showEstimatedCost={
        isChatFeatureEnabled("showChatInfo", chatFeatures) &&
        allowToShowCostEstimation &&
        showEstimatedCost
      }
      modelInfo={modelInfo}
    />
  );
}
