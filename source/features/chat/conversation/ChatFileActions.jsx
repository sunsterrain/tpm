import { tooltip } from "../../../shared/ui/tooltip.js";
import { ChatFileMenu } from "./ChatFileMenu.jsx";
import { ChatFilesToolbar } from "./ChatFilesToolbar.jsx";
import { ChatFilesGrid } from "./ChatFilesGrid.jsx";
import { ChatFilesList } from "./ChatFilesList.jsx";
import { SearchInput } from "../../../shared/ui/SearchInput.jsx";
import { DatabaseIcon } from "../../../shared/icons/DatabaseIcon.jsx";

import { CloudOffIcon } from "../../../shared/icons/CloudOffIcon.jsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { CloudFilledIcon } from "../../../shared/icons/CloudFilledIcon.jsx";
import { useSyncSettingsEnabledMap } from "../../backup/syncPreferences.js";

import {
  FILE_FILTER,
  VIEW_LIST,
  isMediaMimeType,
  toTimestamp,
  VIEW_GRID,
} from "./chatFilesPanelHelpers.js";

import { AttachmentTypeIcon } from "../../attachments/AttachmentTypeIcon.jsx";
import { AttachmentBlobUrlHook } from "../../attachments/AttachmentBlobUrlHook.jsx";
import { isImageAttachment } from "../../attachments/FileFormatAndMimeUtilities.js";
import { defaultExportSelections } from "../../backup/dataTypes.js";

import { useSession } from "../../../services/sync/Session.js";
import { i18n } from "@lingui/core";

import { Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { Text } from "../../../shared/ui/Text.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { CoverImage } from "../../../shared/ui/common/CoverImage.jsx";

import { joinClassNames } from "../../../shared/utils/joinClassNames.js";

import {
  ChatFilesFilterButton,
  FileFilterRow,
  NoChatFilesNote,
} from "./ChatFileActionsElements.jsx";

export function ChatFileActions({
  attachments,
  internalDataSize,
  onOpenMessage,
  onDownload,
  onDelete,
  downloading,
}) {
  const items = [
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
  const openFileMessage = (attachment) => {
    if (!attachment.internal) {
      onOpenMessage(attachment);
    }
  };
  const matchesFilter = (attachment, id) =>
    id === FILE_FILTER.ALL ||
    (!attachment.internal &&
      (id === FILE_FILTER.MEDIA) === isMediaMimeType(attachment.metadata?.type));
  const visibleFiles = useMemo(() => {
    const lowerCased = searchText.trim().toLowerCase();
    return fileEntries
      .filter(
        (fileEntry) =>
          matchesFilter(fileEntry, activeFilterID) &&
          (!lowerCased || (fileEntry.metadata?.name || "").toLowerCase().includes(lowerCased)),
      )
      .sort((left, right) => toTimestamp(right.createdAt) - toTimestamp(left.createdAt));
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
  const renderAttachmentName = (attachment, textClassName) => {
    const hasBlobID = !!attachment.blobID;
    const isWaitingForUpload = !hasBlobID && syncsAttachments;
    return (
      <Text
        {...tooltip(
          hasBlobID
            ? i18n._({
                id: "_6R8Wm" /* Synced to cloud */,
              })
            : isWaitingForUpload
              ? i18n._({
                  id: "GX2EO3" /* Syncing to cloud… */,
                })
              : i18n._({
                  id: "mMm4ha" /* Stored on this device only */,
                }),
        )}
        layout="inlineFlex"
        noShrink
        className={joinClassNames(textClassName)}
      >
        {hasBlobID ? (
          <CloudFilledIcon className="w-4 h-4 text-blue-600 dark:text-blue-500" />
        ) : isWaitingForUpload ? (
          <LoadingSpinner className="w-4 h-4 text-slate-400 dark:text-slate-500" />
        ) : (
          <CloudOffIcon className="w-4 h-4 text-slate-400 dark:text-slate-500" />
        )}
      </Text>
    );
  };
  const buttonClassName =
    "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full rounded-[10px] antialiased flex-none text-sm flex items-center gap-2 truncate px-2 py-2 cursor-pointer hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 disabled:opacity-50 disabled:cursor-not-allowed";
  const renderMenu = (attachment, className) => (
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
  const getCenteredRowNode = (attachment, { iconClassName }) =>
    attachment.internal ? (
      <CenteredRow fullWidth fullHeight>
        <DatabaseIcon className={iconClassName} />
      </CenteredRow>
    ) : isImageAttachment(attachment) ? (
      <AttachmentBlobUrlHook
        attachment={{
          type: isImageAttachment(attachment) ? "tm_image_file" : "tm_blob_file",
          metadata: {
            ...attachment.metadata,
            ...(attachment.localBlobID
              ? {
                  localBlobID: attachment.localBlobID,
                }
              : {}),
          },
          ...(attachment.syncURL
            ? {
                sync: {
                  url: attachment.syncURL,
                  blobID: attachment.blobID,
                },
              }
            : {}),
        }}
        passErrorToChildren={true}
      >
        {({ blobURL, error }) =>
          blobURL && !error ? (
            <CoverImage src={blobURL} alt={attachment.metadata?.name || ""} />
          ) : (
            <CenteredRow fullWidth fullHeight>
              <AttachmentTypeIcon attachment={attachment} className={iconClassName} />
            </CenteredRow>
          )
        }
      </AttachmentBlobUrlHook>
    ) : (
      <CenteredRow fullWidth fullHeight>
        <AttachmentTypeIcon attachment={attachment} className={iconClassName} />
      </CenteredRow>
    );
  const getToggleClassName = (showSearchInput) =>
    joinClassNames(
      "p-2 rounded-lg transition-colors flex items-center justify-center focus-visible:outline-blue-500 focus-visible:outline-offset-2",
      showSearchInput
        ? "bg-slate-900/10 text-slate-900 dark:bg-white/20 dark:text-white"
        : "text-slate-500 hover:bg-slate-900/10 dark:text-slate-400 dark:hover:bg-white/10",
    );
  const closeSearch = () => {
    setShowSearchInput(false);
    setSearchText("");
  };
  return (
    <Column data-element-id="chat-files-filter-list" gap="4">
      <Row gap="2">
        <FileFilterRow>
          {items.map((item) => {
            const isSelected = activeFilterID === item.id;
            return (
              <ChatFilesFilterButton
                data-element-id="chat-files-filter-button"
                data-element-key={item.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilterID(item.id)}
                className={
                  isSelected
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "text-gray-600 hover:text-black bg-gray-100 hover:bg-gray-200 dark:text-gray-200 dark:hover:text-white dark:bg-gray-700 dark:hover:bg-gray-600"
                }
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
          getToggleClassName={getToggleClassName}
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
          getCenteredRowNode={getCenteredRowNode}
          renderText={renderAttachmentName}
          renderMenu={renderMenu}
        />
      ) : (
        <ChatFilesList
          visibleFiles={visibleFiles}
          openFileMessage={openFileMessage}
          internalFileHint={internalFileHint}
          getCenteredRowNode={getCenteredRowNode}
          renderText={renderAttachmentName}
          renderMenu={renderMenu}
        />
      )}
    </Column>
  );
}
