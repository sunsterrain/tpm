import { Column } from "../../../shared/ui/Column.jsx";
import { ProjectFieldHeading } from "./ProjectFieldHeading.jsx";
import { i18n } from "@lingui/core";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { TrainingDataFileUploader } from "../../attachments/TrainingDataFileUploader.jsx";
import { v4 as uuidv4 } from "uuid";
import { AttachmentChipRow } from "../../../shared/ui/layout/AttachmentChipRow.jsx";
import { AttachmentAndImageViewer } from "../../attachments/AttachmentAndImageViewer.jsx";
import { revokeBlobUrls } from "../../../shared/utils/revokeBlobUrls.js";

/** Documents every chat of the project can read. */
export function ProjectFilesField({ forceUploadFile, locked, setFiles, files }) {
  return (
    <Column gap="2">
      <ProjectFieldHeading
        title={i18n._({
          id: "IK1rrU" /* Project documents */,
        })}
        description={i18n._({
          id: "vadr8e" /* These files will be embeded directly to the system instruction for all chats in this proje... */,
        })}
      />
      <Stack textAlign="start">
        <TrainingDataFileUploader
          forceUploadFile={forceUploadFile}
          storeAsMemoryBlob={!forceUploadFile}
          disabled={locked}
          onAttachmentsParsed={(attachments) => {
            setFiles((previousState) => [
              ...previousState,
              ...attachments.map((attachment) => ({
                id: uuidv4(),
                ...attachment,
              })),
            ]);
          }}
        />
      </Stack>
      {files.length > 0 ? (
        <AttachmentChipRow>
          {files.map((attachmentFile, index) => (
            <AttachmentAndImageViewer
              attachmentFile={attachmentFile}
              showDownload={true}
              onRemove={() => {
                revokeBlobUrls([attachmentFile]);
                setFiles((previousState) =>
                  previousState.filter((file, fileIndex) => fileIndex !== index),
                );
              }}
              key={attachmentFile.id}
            />
          ))}
        </AttachmentChipRow>
      ) : null}
    </Column>
  );
}
