import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";

import { WebSearchSourcesList } from "./WebSearchSourcesList.tsx";

import type { ToolCall } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface WebSearchSourcesDialogProps {
  open: boolean | ToolCall;
  setOpen: Dispatch<SetStateAction<boolean>>;
  sources: any[];
}

export function WebSearchSourcesDialog({ open, setOpen, sources }: WebSearchSourcesDialogProps) {
  return (
    <AppDialog
      data-element-id="web-search-sources-dialog"
      open={open}
      setOpen={setOpen}
      size="xl"
      title={<Trans id="Sources" />}
    >
      <div className="mt-4">
        <WebSearchSourcesList
          sources={sources}
          emptyState={
            <div className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">
              <Trans id="No sources available." />
            </div>
          }
        />
      </div>
    </AppDialog>
  );
}
