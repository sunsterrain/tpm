import { AppDialog } from "../../Dialog.jsx";
import { Trans } from "@lingui/react";
import { WebSearchSourcesListView } from "../../chat/ArtifactCardsAndSearchSources.jsx";
export function WebSearchSourcesDialogView({ open, setOpen, sources }) {
  return (
    <AppDialog
      data-element-id="web-search-sources-dialog"
      open={open}
      setOpen={setOpen}
      wide2={true}
      title={<Trans id="sBJ5MF" />}
    >
      <div className="mt-4">
        <WebSearchSourcesListView
          sources={sources}
          emptyState={
            <div className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">
              <Trans id="iTXWx-" />
            </div>
          }
        />
      </div>
    </AppDialog>
  );
}
