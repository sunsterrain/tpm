import { clickDownloadLink } from "../utils/downloadFile.ts";
import { useState, type ReactNode } from "react";
import { Trans } from "@lingui/react";

import { PillButton } from "./PillButton.tsx";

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
    <div className="text-center space-x-2">
      <PillButton data-element-id={`${elementIdPrefix}-copy-button`} onClick={handleCopy}>
        {isCopied ? <Trans id="Copied!" /> : <Trans id="Copy Content" />}
      </PillButton>
      <PillButton data-element-id={`${elementIdPrefix}-download-button`} onClick={handleDownload}>
        {downloadLabel}
      </PillButton>
    </div>
  );
}
