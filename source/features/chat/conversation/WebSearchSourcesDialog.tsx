import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { WebSearchSourcesList } from "./WebSearchSourcesList.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ToolCall } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

function NoSourcesAvailableSection(props: StackProps) {
  return <Stack textSize="sm" tone="grayMuted" textAlign="center" py="8" {...props} />;
}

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
