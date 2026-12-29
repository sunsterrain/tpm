import { clickDownloadLink } from "../utils/downloadFile.ts";
import { useState } from "react";
import { Trans } from "@lingui/react";
import { Stack } from "./Stack.tsx";
import { PillButton } from "./PillButton.tsx";
import type { ReactNode } from "react";

interface CopyAndDownloadButtonsProps {
  elementIdPrefix: string;
  getText: () => string;
  mimeType: string;
  fileName: string;
  downloadLabel: ReactNode;
}

/** "Copy Content" and "Download" for text that is generated on demand. */
export function CopyAndDownloadButtons({
  elementIdPrefix,
  getText,
  mimeType,
  fileName,
  downloadLabel,
}: CopyAndDownloadButtonsProps) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(getText());
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleDownload = () => {
    clickDownloadLink({
      href: `data:${mimeType};charset=utf-8,${encodeURIComponent(getText())}`,
      fileName,
      attach: false,
    });
  };

  return (
    <Stack textAlign="center" spaceX="2">
      <PillButton data-element-id={`${elementIdPrefix}-copy-button`} onClick={handleCopy}>
        {isCopied ? <Trans id="PiH3UR" /* Copied! */ /> : <Trans id="EXTouI" /* Copy Content */ />}
      </PillButton>
      <PillButton data-element-id={`${elementIdPrefix}-download-button`} onClick={handleDownload}>
        {downloadLabel}
      </PillButton>
    </Stack>
  );
}
