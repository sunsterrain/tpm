import { Trans } from "@lingui/react";
import { CopyAndDownloadButtons } from "../../../shared/ui/CopyAndDownloadButtons.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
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
      <Stack textAlign="center" weight="semibold" my="5">
        {title}
      </Stack>
      <CopyAndDownloadButtons
        elementIdPrefix={elementIdPrefix}
        getText={getText}
        mimeType="application/json"
        fileName={fileName}
        downloadLabel={<Trans id="egdeNe" /* Download .json */ />}
      />
      <Highlight language="json">{getText()}</Highlight>
    </div>
  );
}
