import { ProjectFieldHeading } from "./ProjectFieldHeading.tsx";
import { i18n } from "@lingui/core";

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
    <div className="flex flex-col gap-2">
      <ProjectFieldHeading
        title={i18n._("Project documents")}
        description={i18n._(
          "These files will be embeded directly to the system instruction for all chats in this project.",
        )}
      />
      <div className="text-start">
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
      </div>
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
    </div>
  );
}
