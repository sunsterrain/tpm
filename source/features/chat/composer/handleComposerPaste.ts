import { estimateTokenCountMemoized } from "../../attachments/TextRangeExtractor.ts";
import { v4 as uuidv4 } from "uuid";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { fileToAttachment } from "../../attachments/AttachmentContentBuilders.ts";
import { saveBlob } from "../../../services/storage/ChatStorage.ts";
import type { ClipboardEvent } from "react";

/** Handles text and files pasted into the message box. */
export async function handleComposerPaste(
  {
    addDraftAttachments,
    chatFeatures,
    setDraftAttachments,
    draftAttachments,
  }: {
    addDraftAttachments: (
      value: {
        type: string;
        includeFullText: boolean;
        text: string;
        metadata: { name: string; source: string; characters: number; estimatedTokens: number };
        id: string;
      }[],
    ) => void;
    chatFeatures: Record<string, any> | null | undefined;
    setDraftAttachments: (value: any[]) => void;
    draftAttachments: any;
  },
  event: ClipboardEvent<HTMLTextAreaElement>,
) {
  if (
    Array.from(event.clipboardData.items).find(
      (clipboardDataItem) => clipboardDataItem.type === "text/plain",
    )
  ) {
    const pastedText = event.clipboardData.getData("text/plain");
    if (pastedText.length > 16_000) {
      event.preventDefault();
      event.stopPropagation();
      addDraftAttachments([
        {
          type: "tm_text_file",
          includeFullText: true,
          text: pastedText,
          metadata: {
            name: "clipboard.txt",
            source: "clipboard",
            characters: pastedText.length,
            estimatedTokens: estimateTokenCountMemoized(pastedText),
          },
          id: uuidv4(),
        },
      ]);
    }
  } else if (event.clipboardData.files.length > 0) {
    event.preventDefault();
    event.stopPropagation();
    if (!isChatFeatureEnabled("uploadDocument", chatFeatures)) {
      toast.error(
        i18n._({
          id: "Om34YK" /* File upload is not allowed */,
        }),
      );
      return;
    }
    try {
      setDraftAttachments(
        [
          ...draftAttachments,
          ...(await Promise.all(
            Array.from(event.clipboardData.files).map((file) =>
              fileToAttachment(file, {
                saveBlob,
              }),
            ),
          )),
        ].filter(Boolean),
      );
    } catch (error: any) {
      console.error("error while parsing files from clipboard:", error);
      const message = error.message;
      toast.error(
        i18n._({
          id: "Uhcg5w" /* Error: {errorMessage} */,
          values: {
            errorMessage: message,
          },
        }),
      );
    }
    return;
  }
}
