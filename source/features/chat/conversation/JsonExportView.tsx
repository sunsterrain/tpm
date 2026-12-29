import { Trans } from "@lingui/react";
import { CopyAndDownloadButtons } from "../../../shared/ui/CopyAndDownloadButtons.tsx";

import { Highlight } from "./Highlight.tsx";
import type { ReactNode } from "react";

interface JsonExportViewProps {
  title: ReactNode;
  elementIdPrefix: string;
  getText: () => string;
  fileName: string;
}

/** Highlighted JSON with copy and download buttons above it. */
export function JsonExportView({ title, elementIdPrefix, getText, fileName }: JsonExportViewProps) {
  return (
    <div>
      <div className="text-center font-semibold my-5">{title}</div>
      <CopyAndDownloadButtons
        elementIdPrefix={elementIdPrefix}
        getText={getText}
        mimeType="application/json"
        fileName={fileName}
        downloadLabel={<Trans id="Download .json" />}
      />
      <Highlight language="json">{getText()}</Highlight>
    </div>
  );
}
