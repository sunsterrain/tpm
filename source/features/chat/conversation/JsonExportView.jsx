import { Trans } from "@lingui/react";
import { CopyAndDownloadButtons } from "../../../shared/ui/CopyAndDownloadButtons.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Highlight } from "./Highlight.jsx";

/** Highlighted JSON with copy and download buttons above it. */
export function JsonExportView({ title, elementIdPrefix, getText, fileName }) {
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
