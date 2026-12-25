import { AppDialog } from "../../Dialog.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { WebSearchSourcesListView } from "../../chat/ArtifactCardsAndSearchSources.jsx";
import { NoSourcesAvailableSection } from "./WebSearchSourcesDialogElements.jsx";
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
        <WebSearchSourcesListView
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
