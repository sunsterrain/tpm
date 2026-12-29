import { i18n } from "@lingui/core";
import { useEffect, useState } from "react";
import type { ReactEventHandler } from "react";

interface HtmlBlobPreviewFrameProps {
  blob?: BlobPart;
  name?: string;
  onLoad?: ReactEventHandler<any>;
}

export function HtmlBlobPreviewFrame({ blob, name, onLoad }: HtmlBlobPreviewFrameProps) {
  const [previewURL, setPreviewURL] = useState<string | null>(null);
  useEffect(() => {
    const objectUrl = URL.createObjectURL(
      new Blob([blob!], {
        type: "text/html",
      }),
    );
    setPreviewURL(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [blob]);
  if (previewURL) {
    return (
      <iframe
        src={previewURL}
        title={i18n._("{name} preview", {
          name,
        })}
        sandbox="allow-scripts allow-modals"
        onLoad={onLoad}
        className="w-full flex-1 min-h-0 bg-white border-0"
      />
    );
  }
  return null;
}
