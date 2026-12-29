import type { ChatFeatures } from "../../chatFeatures.ts";
import type { RefObject } from "react";
import { AttachmentAndImageViewer } from "../../../attachments/AttachmentAndImageViewer.tsx";
import { fetchPresignedText } from "../../../attachments/PresignedResourceFetch.ts";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { isChatFeatureEnabled } from "../../chatFeatures.ts";
import type { Model, Attachment } from "../../../../shared/types";

interface RenderAttachmentFileInput {
  allowToShowCostEstimation: boolean;
  focusTextInput: (value: boolean) => void;
  chatFeatures: ChatFeatures;
  content: any[];
  editingIndex: number;
  fallbackModel: string;
  handleMessageContentUpdate: (
    content: string | ((previousContent: any) => any) | null | undefined,
  ) => void;
  modelInfo: Model;
  chatUploadsRef: any;
  textInputRef: RefObject<HTMLTextAreaElement | null>;
  setDraftAttachments: (value: Attachment[]) => void;
  setPendingUploads: (value: (previousState: Iterable<string>) => Set<string>) => void;
  showEstimatedCost: boolean;
  draftAttachments: Attachment[];
  pendingUploads: any;
  uploadProgressByFile: any;
  failedUploads: any;
}

export function renderAttachmentFile(
  {
    allowToShowCostEstimation,
    focusTextInput,
    chatFeatures,
    content,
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
  }: RenderAttachmentFileInput,
  attachmentFile: any,
  index: any,
) {
  return (
    <AttachmentAndImageViewer
      attachmentFile={attachmentFile}
      allowPreview={false}
      loading={attachmentFile.id && pendingUploads.has(attachmentFile.id)}
      showError={failedUploads.has(attachmentFile.id)}
      uploadProgress={uploadProgressByFile.get(attachmentFile.id)?.progress}
      onRemove={() => {
        chatUploadsRef.current.cancelUpload(attachmentFile);
        setDraftAttachments(
          draftAttachments.filter((draftAttachment, draftIndex) => draftIndex !== index),
        );
      }}
      onPasteAsText={async () => {
        let attachmentFileText = attachmentFile.text || "";
        if (!attachmentFileText && attachmentFile.sync?.url) {
          try {
            setPendingUploads((previousState) => {
              const previousStateSet = new Set(previousState);
              previousStateSet.add(attachmentFile.id);
              return previousStateSet;
            });
            attachmentFileText = await fetchPresignedText(attachmentFile.sync.url);
          } catch (error) {
            console.error("error fetching attachment", error);
            toast.error(
              i18n._({
                id: "RR2vNF" /* Error pasting attachment as text */,
              }),
            );
            return;
          } finally {
            setPendingUploads((previousState) => {
              const previousStateSet = new Set(previousState);
              previousStateSet.delete(attachmentFile.id);
              return previousStateSet;
            });
          }
        }
        if (
          textInputRef.current?.selectionStart !== undefined &&
          textInputRef.current?.selectionEnd !== undefined
        ) {
          const selectionStart = textInputRef.current?.selectionStart;
          const selectionEnd = textInputRef.current?.selectionEnd;
          handleMessageContentUpdate(
            content.slice(0, selectionStart) + attachmentFileText + content.slice(selectionEnd),
          );
          setDraftAttachments(
            draftAttachments.filter((draftAttachment, draftIndex) => draftIndex !== index),
          );
          setTimeout(() => {
            focusTextInput(true);
            textInputRef.current?.setSelectionRange(
              selectionStart,
              selectionStart + attachmentFileText.length,
            );
          }, 300);
          return;
        }
        handleMessageContentUpdate(attachmentFileText);
        setDraftAttachments(
          draftAttachments.filter((draftAttachment, draftIndex) => draftIndex !== index),
        );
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
      }}
      onRename={
        editingIndex === -1
          ? (name) => {
              setDraftAttachments(
                draftAttachments.map((draftAttachment, draftIndex) =>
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
      key={attachmentFile.id || attachmentFile.metadata?.localBlobID || index}
    />
  );
}
