import { useState } from "react";
import { Trans } from "@lingui/react";
import { Stack } from "./Stack.jsx";
import { PillButton } from "./PillButton.jsx";

/** "Copy Content" and "Download" for text that is generated on demand. */
export function CopyAndDownloadButtons({
  elementIdPrefix,
  getText,
  mimeType,
  fileName,
  downloadLabel,
}) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(getText());
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleDownload = () => {
    const link = window.document.createElement("a");
    link.setAttribute("href", `data:${mimeType};charset=utf-8,${encodeURIComponent(getText())}`);
    link.setAttribute("download", fileName);
    link.click();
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
