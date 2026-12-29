import type { ComponentProps } from "react";

import { FolderDepthLines } from "./FolderDepthLines.tsx";
import { Trans } from "@lingui/react";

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
    <div
      data-element-id="chat-folder-empty-panel"
      className={`flex flex-col relative mt-1 ps-6 ${compactStyle ? "" : "gap-y-2"}`}
    >
      <FolderDepthLines depth={1} />
      <EmptyFolderCenteredActions
        className="leading-normal h-10 border-dashed"
        alwaysDark={resolvedSidebarTheme === "always-dark"}
      >
        <span>
          <Trans id="Empty folder" />
        </span>
      </EmptyFolderCenteredActions>
    </div>
  ) : null;
}

function EmptyFolderCenteredActions({
  alwaysDark,
  className,
  ...props
}: Omit<ComponentProps<"div">, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <div
      className={`text-center flex items-center justify-center p-2 rounded-md text-sm font-normal mb-2 mt-2 border ${
        alwaysDark
          ? "text-slate-400 border-slate-600"
          : "text-slate-500 border-slate-900/30 dark:text-slate-400 dark:border-slate-600"
      } ${className ?? ""}`}
      {...props}
    />
  );
}
