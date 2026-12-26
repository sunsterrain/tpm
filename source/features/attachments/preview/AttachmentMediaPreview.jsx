import { FILE_FORMAT } from "../FileFormatAndMimeUtilities.js";

import { Stack } from "../../../shared/ui/Stack.jsx";

/** The scrollable, centred area an image, sound or video is shown in. */
function AttachmentMediaFrame({ children }) {
  return (
    <Stack
      layout="row"
      minHeightZero
      grow
      align="center"
      justify="center"
      overflow="auto"
      fill="slateMist"
      padding="4"
      extraClassName="dark:bg-zinc-800"
    >
      {children}
    </Stack>
  );
}

export function AttachmentImagePreview({ src, alt, onError }) {
  return (
    <AttachmentMediaFrame>
      <img
        src={src}
        alt={alt}
        onError={onError}
        className="max-h-full max-w-full rounded-lg object-contain"
      />
    </AttachmentMediaFrame>
  );
}

/** Plays a sound or a video, depending on the file format. */
export function AttachmentPlayerPreview({ src, previewFormat, onError }) {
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
          className="max-h-full max-w-full rounded-lg bg-black"
        />
      )}
    </AttachmentMediaFrame>
  );
}
