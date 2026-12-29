import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";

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
      label: i18n._("All"),
      id: FILE_FILTER.ALL,
    },
    {
      label: i18n._("Media"),
      id: FILE_FILTER.MEDIA,
    },
    {
      label: i18n._("Documents"),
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
                name: i18n._("Internal data"),
                size: internalDataSize,
              },
            },
          ]),
    ],
    [attachments, internalDataSize],
  );
  const internalFileHint = i18n._(
    "Data the AI provider needs to continue this chat, such as reasoning signatures. It is not shown in messages.",
  );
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
      <div className="flex items-center justify-center w-full h-full">
        <DatabaseIcon className={iconClassName} />
      </div>
    ) : isImageAttachment(attachment) ? (
      <ImageFileThumbnail attachment={attachment} iconClassName={iconClassName} />
    ) : (
      <div className="flex items-center justify-center w-full h-full">
        <AttachmentTypeIcon attachment={attachment} className={iconClassName} />
      </div>
    );
  const closeSearch = () => {
    setShowSearchInput(false);
    setSearchText("");
  };
  return (
    <div data-element-id="chat-files-filter-list" className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto grow no-scrollbar">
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
        </div>
        <ChatFilesToolbar
          showSearchInput={showSearchInput}
          closeSearch={closeSearch}
          setShowSearchInput={setShowSearchInput}
          viewMode={viewMode}
          setViewMode={setViewMode}
        />
      </div>
      {showSearchInput ? (
        <SearchInput
          data-element-id="chat-files-search-input"
          autoFocus={true}
          placeholder={i18n._("Search by file name")}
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
        <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
          {fileEntries.length === 0 ? (
            <Trans id="No files in this chat yet." />
          ) : (
            <Trans id="No files match your search." />
          )}
        </div>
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
    </div>
  );
}

function ChatFilesFilterButton({
  isSelected,
  ...props
}: Omit<ButtonProps, "isSelected"> & { isSelected: boolean }) {
  return (
    <Button
      className={`rounded-full font-medium transition-all text-sm px-3 py-1.5 whitespace-nowrap focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
        isSelected
          ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
          : "text-gray-600 hover:text-black bg-gray-100 hover:bg-gray-200 dark:text-gray-200 dark:hover:text-white dark:bg-gray-700 dark:hover:bg-gray-600"
      }`}
      {...props}
    />
  );
}
