import { DocumentIcon } from "../../../shared/icons/DocumentIcon.tsx";
import { PaperclipIcon } from "../../../shared/icons/PaperclipIcon.tsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.tsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.tsx";
import { i18n } from "@lingui/core";

import type { Folder } from "../../../shared/types";
import type { RefObject } from "react";

interface FolderTitleLabelProps {
  spanRef: RefObject<HTMLSpanElement | null>;
  isTitleTruncated: boolean;
  folderTitle: string;
  resolvedSidebarTheme: string;
  folder: Folder;
  model: string;
  getAgentByID: (assignedAgentID: string) => any;
}

/** The name of a folder, how many chats it has, and icons for its settings. */
export function FolderTitleLabel({
  spanRef,
  isTitleTruncated,
  folderTitle,
  resolvedSidebarTheme,
  folder,
  model,
  getAgentByID,
}: FolderTitleLabelProps) {
  return (
    <>
      <span
        ref={spanRef}
        className="truncate min-w-0 [unicode-bidi:plaintext]"
        {...(isTitleTruncated
          ? {
              "data-tooltip-id": "global",
              "data-tooltip-content": folderTitle || i18n._("(Untitled)"),
            }
          : {})}
      >
        {folderTitle || i18n._("(Untitled)")}
      </span>
      <span
        className={`flex items-center text-xs whitespace-nowrap rounded-full px-1 ms-1 justify-center ${resolvedSidebarTheme === "always-dark" ? "text-white/70" : "text-slate-900/70 dark:text-white/70"} ${resolvedSidebarTheme === "always-dark" ? "bg-white/10" : "bg-slate-900/10 dark:bg-white/10"}`}
      >
        {folder.childrenCount ?? 0}
      </span>
      {folder.settings?.assignedAgentID ||
      model ||
      folder.settings?.systemMessage?.length ||
      folder.settings?.files?.length ? (
        <div className="flex items-center gap-0.5 ms-2 opacity-70">
          {folder.settings?.assignedAgentID ? (
            <ResolvedImageAndCharacterAvatar
              character={getAgentByID(folder.settings?.assignedAgentID)}
              size="size4"
            />
          ) : null}
          {model ? <ModelAndProviderIcons model={model} size="extra-small" /> : null}
          {folder.settings?.systemMessage?.length ? (
            <DocumentIcon className="w-4 h-4" aria-label={i18n._("Defined system messages")} />
          ) : null}
          {folder.settings?.files?.length ? (
            <PaperclipIcon className="w-4 h-4" aria-label={i18n._("Attached files")} />
          ) : null}
        </div>
      ) : null}
    </>
  );
}
