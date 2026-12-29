import { DocumentIcon } from "../../../shared/icons/DocumentIcon.tsx";
import { PaperclipIcon } from "../../../shared/icons/PaperclipIcon.tsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.tsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.tsx";
import { i18n } from "@lingui/core";
import { Row } from "../../../shared/ui/Row.tsx";
import { FolderChatCount } from "./ChatFolderElements.tsx";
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
              "data-tooltip-content":
                folderTitle ||
                i18n._({
                  id: "e43Ana" /* (Untitled) */,
                }),
            }
          : {})}
      >
        {folderTitle ||
          i18n._({
            id: "e43Ana" /* (Untitled) */,
          })}
      </span>
      <FolderChatCount
        tone={resolvedSidebarTheme === "always-dark" ? "white/70" : "slate-900/70 | white/70"}
        fill={resolvedSidebarTheme === "always-dark" ? "whiteGlass" : "slateGlass"}
      >
        {folder.childrenCount ?? 0}
      </FolderChatCount>
      {folder.settings?.assignedAgentID ||
      model ||
      folder.settings?.systemMessage?.length ||
      folder.settings?.files?.length ? (
        <Row gap="0.5" ms="2" opacity="muted">
          {folder.settings?.assignedAgentID ? (
            <ResolvedImageAndCharacterAvatar
              character={getAgentByID(folder.settings?.assignedAgentID)}
              size="size4"
            />
          ) : null}
          {model ? <ModelAndProviderIcons model={model} size="extra-small" /> : null}
          {folder.settings?.systemMessage?.length ? (
            <DocumentIcon
              size="4"
              aria-label={i18n._({
                id: "nH6IjX" /* Defined system messages */,
              })}
            />
          ) : null}
          {folder.settings?.files?.length ? (
            <PaperclipIcon
              size="4"
              aria-label={i18n._({
                id: "2_fy8w" /* Attached files */,
              })}
            />
          ) : null}
        </Row>
      ) : null}
    </>
  );
}
