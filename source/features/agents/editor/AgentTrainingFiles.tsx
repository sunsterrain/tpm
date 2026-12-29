import { Trans } from "@lingui/react";

import { TrainingDataFileUploader } from "../../attachments/TrainingDataFileUploader.tsx";
import { toast } from "react-hot-toast";
import { v4 as uuidv4 } from "uuid";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { AttachmentChipRow } from "../../../shared/ui/layout/AttachmentChipRow.tsx";
import { AttachmentAndImageViewer } from "../../attachments/AttachmentAndImageViewer.tsx";
import type { ContentPart, Translate } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";
import { revokeBlobUrls } from "../../../shared/utils/revokeBlobUrls";

interface AgentTrainingFilesProps {
  showOrgUserVisibilityLabel: boolean;
  defaultModel: string | null;
  isEnforceDefaultModel: boolean;
  shouldSyncTrainingFiles: boolean;
  trainingFiles: ContentPart[];
  amount: number;
  translate: Translate;
  setTrainingFiles: Dispatch<SetStateAction<ContentPart[]>>;
}

export function AgentTrainingFiles({
  showOrgUserVisibilityLabel,
  defaultModel,
  isEnforceDefaultModel,
  shouldSyncTrainingFiles,
  trainingFiles,
  amount,
  translate,
  setTrainingFiles,
}: AgentTrainingFilesProps) {
  return (
    <div>
      <div className="text-xs text-gray-500">
        <Trans id="Upload documents to help the AI agent understand your domain knowledge better. The documents will be included directly to the model's system instruction." />{" "}
      </div>
      {showOrgUserVisibilityLabel ? (
        <div className="text-xs text-orange-500">
          <Trans id="Your users will not see the training files you uploaded." />
        </div>
      ) : null}
      {defaultModel && isEnforceDefaultModel ? null : (
        <div className="text-xs text-red-500 my-2">
          <Trans id="To add training files, you must assign a model for this AI agent first." />
        </div>
      )}
      <div className="flex justify-between text-start mt-2">
        <TrainingDataFileUploader
          forceUploadFile={shouldSyncTrainingFiles}
          storeAsMemoryBlob={!shouldSyncTrainingFiles}
          disabled={!defaultModel || !isEnforceDefaultModel}
          onAttachmentsParsed={(event: any[]) => {
            if (
              trainingFiles.reduce(
                (accumulator, item) => accumulator + item.metadata?.estimatedTokens || 0,
                0,
              ) +
                event.reduce(
                  (accumulator, item) => accumulator + item.metadata?.estimatedTokens || 0,
                  0,
                ) >
              amount
            ) {
              toast.error(
                translate(
                  "The total length of your training files is too big for the selected model. Please remove some files or select another model.",
                ),
              );
            } else {
              setTrainingFiles((items) => [
                ...items,
                ...event.map((item) => ({
                  id: uuidv4(),
                  ...item,
                })),
              ]);
            }
          }}
        />
        {trainingFiles.length > 1 && (
          <ConfirmationButton
            data-element-id="agents-editor-training-files-clear-button"
            className="font-semibold text-red-500 hover:underline"
            onConfirmed={() => {
              setTrainingFiles([]);
              revokeBlobUrls(trainingFiles);
            }}
          >
            <Trans id="Clear all" />
          </ConfirmationButton>
        )}
      </div>
      {trainingFiles.length > 0 ? (
        <AttachmentChipRow>
          {trainingFiles.map((attachmentFile, index) => (
            <AttachmentAndImageViewer
              attachmentFile={attachmentFile}
              showDownload={true}
              onRemove={() => {
                setTrainingFiles((items) => items.filter((file, fileIndex) => fileIndex !== index));
                revokeBlobUrls([attachmentFile]);
              }}
              key={attachmentFile.id}
            />
          ))}
        </AttachmentChipRow>
      ) : null}
    </div>
  );
}
