import { FILE_FORMAT } from "../FileFormatAndMimeUtilities.ts";

import type { ReactNode, SyntheticEvent } from "react";

/** The scrollable, centred area an image, sound or video is shown in. */
function AttachmentMediaFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-slate-100 p-4 dark:bg-zinc-800">
      {children}
    </div>
  );
}

interface AttachmentImagePreviewProps {
  src: string | undefined;
  alt: string;
  onError: (event: SyntheticEvent<any>) => void;
}

export function AttachmentImagePreview({ src, alt, onError }: AttachmentImagePreviewProps) {
  return (
    <AttachmentMediaFrame>
      <img
        src={src}
        alt={alt}
        onError={onError}
        className="rounded-lg max-w-full object-contain max-h-full"
      />
    </AttachmentMediaFrame>
  );
}

interface AttachmentPlayerPreviewProps {
  src: string | undefined;
  previewFormat: any;
  onError: (event: SyntheticEvent<any>) => void;
}

/** Plays a sound or a video, depending on the file format. */
export function AttachmentPlayerPreview({
  src,
  previewFormat,
  onError,
}: AttachmentPlayerPreviewProps) {
  return (
    <AttachmentMediaFrame>
      {previewFormat === FILE_FORMAT.AUDIO ? (
        <audio
          data-element-id="attachment-viewer-audio"
          controls={true}
          src={src}
          onError={onError}
          className="w-full max-w-md"
        />
      ) : (
        <video
          data-element-id="attachment-viewer-video"
          controls={true}
          playsInline={true}
          src={src}
          onError={onError}
          className="rounded-lg bg-black max-w-full max-h-full"
        />
      )}
    </AttachmentMediaFrame>
  );
}
