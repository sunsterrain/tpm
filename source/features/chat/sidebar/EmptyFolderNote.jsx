import { FolderDepthLines } from "./FolderDepthLines.jsx";
import { Trans } from "@lingui/react";
import { Column } from "../../../shared/ui/Column.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { EmptyFolderCenteredActions } from "./ChatFolderElements.jsx";

/** Shown inside an open folder that has no chats. */
export function EmptyFolderNote({ open, folder, compactStyle, resolvedSidebarTheme }) {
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
        className={joinClassNames(
          "h-10 border-dashed leading-normal",
          resolvedSidebarTheme === "always-dark"
            ? "text-slate-400 border-slate-600"
            : "text-slate-500 border-slate-900/30 dark:text-slate-400 dark:border-slate-600",
        )}
      >
        <span>
          <Trans id="lUveJD" /* Empty folder */ />
        </span>
      </EmptyFolderCenteredActions>
    </Column>
  ) : null;
}
