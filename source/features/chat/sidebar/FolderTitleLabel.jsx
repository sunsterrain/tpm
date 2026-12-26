import { DocumentIcon } from "../../../shared/icons/DocumentIcon.jsx";
import { PaperclipIcon } from "../../../shared/icons/PaperclipIcon.jsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { i18n } from "@lingui/core";
import { Row } from "../../../shared/ui/Row.jsx";
import { FolderChatCount } from "./ChatFolderElements.jsx";

/** The name of a folder, how many chats it has, and icons for its settings. */
export function FolderTitleLabel({
  spanRef,
  isTitleTruncated,
  folderTitle,
  resolvedSidebarTheme,
  folder,
  model,
  getAgentByID,
}) {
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
        className={
          resolvedSidebarTheme === "always-dark"
            ? "text-white/70 bg-white/10"
            : "text-slate-900/70 bg-slate-900/10 dark:bg-white/10 dark:text-white/70"
        }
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
              className="w-4 h-4"
              aria-label={i18n._({
                id: "nH6IjX" /* Defined system messages */,
              })}
            />
          ) : null}
          {folder.settings?.files?.length ? (
            <PaperclipIcon
              className="w-4 h-4"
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
