import { Column } from "../../../shared/ui/Column.tsx";
import { ProjectFieldHeading } from "./ProjectFieldHeading.tsx";
import { i18n } from "@lingui/core";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { TrainingDataFileUploader } from "../../attachments/TrainingDataFileUploader.tsx";
import { v4 as uuidv4 } from "uuid";
import { AttachmentChipRow } from "../../../shared/ui/layout/AttachmentChipRow.tsx";
import { AttachmentAndImageViewer } from "../../attachments/AttachmentAndImageViewer.tsx";
import { revokeBlobUrls } from "../../../shared/utils/revokeBlobUrls.ts";
import type { Attachment } from "../../../shared/types";

interface ProjectFilesFieldProps {
  forceUploadFile: any;
  locked: boolean;
  setFiles: (value: ((previousState: any) => any[]) | ((previousState: any) => any)) => void;
  files: any[];
}

/** Documents every chat of the project can read. */
export function ProjectFilesField({
  forceUploadFile,
  locked,
  setFiles,
  files,
}: ProjectFilesFieldProps) {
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
          onAttachmentsParsed={(attachments: Attachment[]) => {
            setFiles((previousState) => [
              ...previousState,
              ...attachments.map((attachment) => ({
                // @ts-expect-error the file record brings its own id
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
                  previousState.filter((file: File, fileIndex: number) => fileIndex !== index),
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
