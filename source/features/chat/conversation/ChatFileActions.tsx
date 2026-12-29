import { ChatFileMenu } from "./ChatFileMenu.tsx";
import { ChatFilesToolbar } from "./ChatFilesToolbar.tsx";
import { ChatFilesGrid } from "./ChatFilesGrid.tsx";
import { ChatFilesList } from "./ChatFilesList.tsx";
import { SearchInput } from "../../../shared/ui/SearchInput.tsx";
import { DatabaseIcon } from "../../../shared/icons/DatabaseIcon.tsx";

import { useSyncSettingsEnabledMap } from "../../backup/syncPreferences.ts";

import {
  FILE_FILTER,
  VIEW_LIST,
  isMediaMimeType,
  toTimestamp,
  VIEW_GRID,
} from "./chatFilesPanelHelpers.ts";

import { AttachmentTypeIcon } from "../../attachments/AttachmentTypeIcon.tsx";
import { isImageAttachment } from "../../attachments/FileFormatAndMimeUtilities.ts";
import { defaultExportSelections } from "../../backup/dataTypes.ts";

import { useSession } from "../../../services/sync/Session.ts";
import { i18n } from "@lingui/core";

import { Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import { Row } from "../../../shared/ui/Row.tsx";

import {
  ChatFilesFilterButton,
  FileFilterRow,
  NoChatFilesNote,
} from "./ChatFileActionsElements.tsx";
import { FileSyncStatusIcon } from "./FileSyncStatusIcon.tsx";
import { ImageFileThumbnail } from "./ImageFileThumbnail.tsx";
import type { Attachment } from "../../../shared/types";

interface ChatFileActionsProps {
  attachments: Attachment[];
  internalDataSize: any;
  onOpenMessage: (event: Attachment) => void;
  onDownload: (attachment: Attachment) => void;
  onDelete: (attachment: Attachment) => void;
  downloading: boolean;
}

export function ChatFileActions({
  attachments,
  internalDataSize,
  onOpenMessage,
  onDownload,
  onDelete,
  downloading,
}: ChatFileActionsProps) {
  const filters = [
    {
      label: i18n._({
        id: "N40H-G" /* All */,
      }),
      id: FILE_FILTER.ALL,
    },
    {
      label: i18n._({
        id: "xYilR2" /* Media */,
      }),
      id: FILE_FILTER.MEDIA,
    },
    {
      label: i18n._({
        id: "E_muDO" /* Documents */,
      }),
      id: FILE_FILTER.DOCUMENTS,
    },
  ];
  const syncStatus = useSession()?.syncStatus;
  const [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({});
  const syncsAttachments =
    ["scheduled", "started"].includes(syncStatus) &&
    (syncSettingsEnabledMap.attachments ?? defaultExportSelections.attachments);
  const [activeFilterID, setActiveFilterID] = useState(FILE_FILTER.ALL);
  const [viewMode, setViewMode] = useState(VIEW_LIST);
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [searchText, setSearchText] = useState("");
  const fileEntries = useMemo(
    () => [
      ...attachments.map((attachment) => ({
        ...attachment,
        key: attachment.attachmentID || attachment.blobID || attachment.localBlobID,
      })),
      ...(internalDataSize == null
        ? []
        : [
            {
              key: "internal-data",
              internal: true,
              metadata: {
                name: i18n._({
                  id: "73kBI8" /* Internal data */,
                }),
                size: internalDataSize,
              },
            },
          ]),
    ],
    [attachments, internalDataSize],
  );
  const internalFileHint = i18n._({
    id: "xNzQOd" /* Data the AI provider needs to continue this chat, such as reasoning signatures. It is not... */,
  });
  const openFileMessage = (attachment: Attachment) => {
    if (!attachment.internal) {
      onOpenMessage(attachment);
    }
  };
  const matchesFilter = (attachment: any, id: string) =>
    id === FILE_FILTER.ALL ||
    (!attachment.internal &&
      (id === FILE_FILTER.MEDIA) === isMediaMimeType(attachment.metadata?.type!));
  const visibleFiles = useMemo(() => {
    const lowerCased = searchText.trim().toLowerCase();
    return fileEntries
      .filter(
        (fileEntry) =>
          matchesFilter(fileEntry, activeFilterID) &&
          (!lowerCased || (fileEntry.metadata?.name || "").toLowerCase().includes(lowerCased)),
      )
      .sort((left: any, right: any) => toTimestamp(right.createdAt) - toTimestamp(left.createdAt));
  }, [fileEntries, activeFilterID, searchText]);
  const fileCountByFilter = useMemo(
    () =>
      Object.fromEntries(
        Object.values(FILE_FILTER).map((item) => [
          item,
          fileEntries.filter((attachment) => matchesFilter(attachment, item)).length,
        ]),
      ),
    [fileEntries],
  );
  const renderAttachmentName = (attachment: Attachment, textClassName: string | undefined) => {
    const hasBlobID = !!attachment.blobID;
    const isWaitingForUpload = !hasBlobID && syncsAttachments;
    return (
      <FileSyncStatusIcon
        hasBlobID={hasBlobID}
        isWaitingForUpload={isWaitingForUpload}
        textClassName={textClassName}
      />
    );
  };
  const buttonClassName =
    "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full rounded-[10px] antialiased flex-none text-sm flex items-center gap-2 truncate px-2 py-2 cursor-pointer hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 disabled:opacity-50 disabled:cursor-not-allowed";
  const renderMenu = (attachment: Attachment, className: string) => (
    <ChatFileMenu
      className={className}
      buttonClassName={buttonClassName}
      onOpenMessage={onOpenMessage}
      attachment={attachment}
      downloading={downloading}
      onDownload={onDownload}
      onDelete={onDelete}
    />
  );
  const renderThumbnail = (
    attachment: Attachment,
    { iconClassName }: { iconClassName?: string },
  ) =>
    attachment.internal ? (
      <CenteredRow fullWidth fullHeight>
        <DatabaseIcon className={iconClassName} />
      </CenteredRow>
    ) : isImageAttachment(attachment) ? (
      <ImageFileThumbnail attachment={attachment} iconClassName={iconClassName} />
    ) : (
      <CenteredRow fullWidth fullHeight>
        <AttachmentTypeIcon attachment={attachment} className={iconClassName} />
      </CenteredRow>
    );
  const closeSearch = () => {
    setShowSearchInput(false);
    setSearchText("");
  };
  return (
    <Column data-element-id="chat-files-filter-list" gap="4">
      <Row gap="2">
        <FileFilterRow>
          {filters.map((item) => {
            const isSelected = activeFilterID === item.id;
            return (
              <ChatFilesFilterButton
                data-element-id="chat-files-filter-button"
                data-element-key={item.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilterID(item.id)}
                isSelected={isSelected}
                key={item.id}
              >
                {item.label}
                {" ("}
                {fileCountByFilter[item.id]})
              </ChatFilesFilterButton>
            );
          })}
        </FileFilterRow>
        <ChatFilesToolbar
          showSearchInput={showSearchInput}
          closeSearch={closeSearch}
          setShowSearchInput={setShowSearchInput}
          viewMode={viewMode}
          setViewMode={setViewMode}
        />
      </Row>
      {showSearchInput ? (
        <SearchInput
          data-element-id="chat-files-search-input"
          autoFocus={true}
          placeholder={i18n._({
            id: "tKpj8Q" /* Search by file name */,
          })}
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              closeSearch();
            }
          }}
        />
      ) : null}
      {visibleFiles.length === 0 ? (
        <NoChatFilesNote>
          {fileEntries.length === 0 ? (
            <Trans id="hxASOt" /* No files in this chat yet. */ />
          ) : (
            <Trans id="sVa9ZP" /* No files match your search. */ />
          )}
        </NoChatFilesNote>
      ) : viewMode === VIEW_GRID ? (
        <ChatFilesGrid
          visibleFiles={visibleFiles}
          openFileMessage={openFileMessage}
          internalFileHint={internalFileHint}
          renderThumbnail={renderThumbnail}
          renderText={renderAttachmentName}
          renderMenu={renderMenu}
        />
      ) : (
        <ChatFilesList
          visibleFiles={visibleFiles}
          openFileMessage={openFileMessage}
          internalFileHint={internalFileHint}
          renderThumbnail={renderThumbnail}
          renderText={renderAttachmentName}
          renderMenu={renderMenu}
        />
      )}
    </Column>
  );
}
