import { Box } from "../../../shared/ui/Box.tsx";
import { FILE_FORMAT } from "../FileFormatAndMimeUtilities.ts";

import { Stack } from "../../../shared/ui/Stack.tsx";
import type { ReactNode, SyntheticEvent } from "react";

/** The scrollable, centred area an image, sound or video is shown in. */
function AttachmentMediaFrame({ children }: { children: ReactNode }) {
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

interface AttachmentImagePreviewProps {
  src: string | undefined;
  alt: string;
  onError: (event: SyntheticEvent<any>) => void;
}

export function AttachmentImagePreview({ src, alt, onError }: AttachmentImagePreviewProps) {
  return (
    <AttachmentMediaFrame>
      <Box
        as="img"
        src={src}
        alt={alt}
        onError={onError}
        rounded="lg"
        maxWidth="full"
        fit="contain"
        maxHeight="full"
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
        <Box
          as="audio"
          data-element-id="attachment-viewer-audio"
          controls={true}
          src={src}
          onError={onError}
          fullWidth
          maxWidth="md"
        />
      ) : (
        <Box
          as="video"
          data-element-id="attachment-viewer-video"
          controls={true}
          playsInline={true}
          src={src}
          onError={onError}
          rounded="lg"
          fill="black"
          maxWidth="full"
          maxHeight="full"
        />
      )}
    </AttachmentMediaFrame>
  );
}
