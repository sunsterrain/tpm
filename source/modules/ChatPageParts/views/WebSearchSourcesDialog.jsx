import { AppDialog } from "../../Dialog.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { WebSearchSourcesListView } from "../../chat/ArtifactCardsAndSearchSources.jsx";
export function WebSearchSourcesDialog({ open, setOpen, sources }) {
  return (
    <AppDialog
      data-element-id="web-search-sources-dialog"
      open={open}
      setOpen={setOpen}
      wide2={true}
      title={<Trans id="sBJ5MF" /* Sources */ />}
    >
      <Stack mt="4">
        <WebSearchSourcesListView
          sources={sources}
          emptyState={
            <Stack
              textSize="sm"
              className="text-gray-500 dark:text-gray-400"
              textAlign="center"
              py="8"
            >
              <Trans id="iTXWx-" /* No sources available. */ />
            </Stack>
          }
        />
      </Stack>
    </AppDialog>
  );
}
