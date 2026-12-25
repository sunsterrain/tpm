import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { WebSearchSourcesList } from "./WebSearchSourcesList.jsx";
import { NoSourcesAvailableSection } from "./NoSourcesAvailableSection.jsx";

export function WebSearchSourcesDialog({ open, setOpen, sources }) {
  return (
    <AppDialog
      data-element-id="web-search-sources-dialog"
      open={open}
      setOpen={setOpen}
      extraWide={true}
      title={<Trans id="sBJ5MF" /* Sources */ />}
    >
      <Stack mt="4">
        <WebSearchSourcesList
          sources={sources}
          emptyState={
            <NoSourcesAvailableSection>
              <Trans id="iTXWx-" /* No sources available. */ />
            </NoSourcesAvailableSection>
          }
        />
      </Stack>
    </AppDialog>
  );
}
