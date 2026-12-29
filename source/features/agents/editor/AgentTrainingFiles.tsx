import { Text } from "../../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { TrainingDataFileUploader } from "../../attachments/TrainingDataFileUploader.tsx";
import { toast } from "react-hot-toast";
import { v4 as uuidv4 } from "uuid";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { AttachmentChipRow } from "../../../shared/ui/layout/AttachmentChipRow.tsx";
import { AttachmentAndImageViewer } from "../../attachments/AttachmentAndImageViewer.tsx";
import type { ContentPart, Translate } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface AgentTrainingFilesProps {
  showOrgUserVisibilityLabel: boolean;
  defaultModel: string | null;
  isEnforceDefaultModel: boolean;
  shouldSyncTrainingFiles: boolean;
  trainingFiles: ContentPart[];
  amount: number;
  _: Translate;
  setTrainingFiles: Dispatch<SetStateAction<ContentPart[]>>;
  addTrainingFiles: (items: ContentPart[]) => void;
}

export function AgentTrainingFiles({
  showOrgUserVisibilityLabel,
  defaultModel,
  isEnforceDefaultModel,
  shouldSyncTrainingFiles,
  trainingFiles,
  amount,
  _,
  setTrainingFiles,
  addTrainingFiles,
}: AgentTrainingFilesProps) {
  return (
    <div>
      <Text as="div" scale="xs" tone="captionGray">
        <Trans
          id="-H4f9W" /* Upload documents to help the AI agent understand your domain knowledge better. The documen... */
        />{" "}
      </Text>
      {showOrgUserVisibilityLabel ? (
        <Text as="div" scale="xs" tone="warning">
          <Trans id="QOj7An" /* Your users will not see the training files you uploaded. */ />
        </Text>
      ) : null}
      {defaultModel && isEnforceDefaultModel ? null : (
        <Stack textSize="xs" tone="error" my="2">
          <Trans
            id="9MA8Qv" /* To add training files, you must assign a model for this AI agent first. */
          />
        </Stack>
      )}
      <SplitRow textAlign="start" mt="2" align="none">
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
                _({
                  id: "vhyRqG" /* The total length of your training files is too big for the selected model. Please remove s... */,
                }),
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
            weight="semibold"
            tone="error"
            underlineOnHover
            onConfirmed={() => {
              setTrainingFiles([]);
              addTrainingFiles(trainingFiles);
            }}
          >
            <Trans id="yYxB17" /* Clear all */ />
          </ConfirmationButton>
        )}
      </SplitRow>
      {trainingFiles.length > 0 ? (
        <AttachmentChipRow>
          {trainingFiles.map((attachmentFile, index) => (
            <AttachmentAndImageViewer
              attachmentFile={attachmentFile}
              showDownload={true}
              onRemove={() => {
                setTrainingFiles((items) => items.filter((file, fileIndex) => fileIndex !== index));
                addTrainingFiles([attachmentFile]);
              }}
              key={attachmentFile.id}
            />
          ))}
        </AttachmentChipRow>
      ) : null}
    </div>
  );
}
