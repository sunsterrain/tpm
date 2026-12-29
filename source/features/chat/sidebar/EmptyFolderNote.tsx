import { FolderDepthLines } from "./FolderDepthLines.tsx";
import { Trans } from "@lingui/react";
import { Column } from "../../../shared/ui/Column.tsx";
import { EmptyFolderCenteredActions } from "./ChatFolderElements.tsx";
import type { Folder } from "../../../shared/types";

interface EmptyFolderNoteProps {
  open: boolean | undefined;
  folder: Folder;
  compactStyle: boolean | undefined;
  resolvedSidebarTheme: string;
}

/** Shown inside an open folder that has no chats. */
export function EmptyFolderNote({
  open,
  folder,
  compactStyle,
  resolvedSidebarTheme,
}: EmptyFolderNoteProps) {
  return open && folder.childrenCount === 0 ? (
    <Column
      data-element-id="chat-folder-empty-panel"
      position="relative"
      mt="1"
      ps="6"
      gapY={compactStyle ? undefined : "2"}
    >
      <FolderDepthLines depth={1} />
      <EmptyFolderCenteredActions
        leading="normal"
        h="10"
        dashed
        alwaysDark={resolvedSidebarTheme === "always-dark"}
      >
        <span>
          <Trans id="lUveJD" /* Empty folder */ />
        </span>
      </EmptyFolderCenteredActions>
    </Column>
  ) : null;
}
