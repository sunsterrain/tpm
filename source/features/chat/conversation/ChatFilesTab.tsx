import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";

import { ChatFilesToolbar } from "./ChatFilesToolbar.tsx";
import { ChatFilesGrid } from "./ChatFilesGrid.tsx";
import { ChatFilesList } from "./ChatFilesList.tsx";
import { SearchInput } from "../../../shared/ui/SearchInput.tsx";

import { useSyncSettingsEnabledMap } from "../../backup/syncPreferences.ts";

import { FILE_FILTER, VIEW_GRID, VIEW_LIST } from "./chatFilesPanelHelpers.ts";
import { useChatFilesFilter } from "./useChatFilesFilter.ts";

import { defaultExportSelections } from "../../backup/dataTypes.ts";

import { useSession } from "../../../services/sync/Session.ts";
import { i18n } from "@lingui/core";

import { Trans } from "@lingui/react";
import { useState } from "react";

import type { Attachment } from "../../../shared/types";

interface ChatFilesTabProps {
  attachments: Attachment[];
  internalDataSize: number | null | undefined;
  onOpenMessage: (event: Attachment) => void;
  onDownload: (attachment: Attachment) => void;
  onDelete: (attachment: Attachment) => void;
  downloading: boolean;
}

export function ChatFilesTab({
  attachments,
  internalDataSize,
  onOpenMessage,
  onDownload,
  onDelete,
  downloading,
}: ChatFilesTabProps) {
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
  const [viewMode, setViewMode] = useState(VIEW_LIST);
  const [showSearchInput, setShowSearchInput] = useState(false);
  const {
    hasFiles,
    visibleFiles,
    fileCountByFilter,
    activeFilterID,
    setActiveFilterID,
    searchText,
    setSearchText,
  } = useChatFilesFilter(attachments, internalDataSize);
  const internalFileHint = i18n._(
    "Data the AI provider needs to continue this chat, such as reasoning signatures. It is not shown in messages.",
  );
  const openFileMessage = (attachment: Attachment) => {
    if (!attachment.internal) {
      onOpenMessage(attachment);
    }
  };
  const closeSearch = () => {
    setShowSearchInput(false);
    setSearchText("");
  };
  const fileViewProps = {
    visibleFiles,
    openFileMessage,
    internalFileHint,
    syncsAttachments,
    menuActions: { onOpenMessage, downloading, onDownload, onDelete },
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
          autoFocus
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
          {hasFiles ? (
            <Trans id="No files match your search." />
          ) : (
            <Trans id="No files in this chat yet." />
          )}
        </div>
      ) : viewMode === VIEW_GRID ? (
        <ChatFilesGrid {...fileViewProps} />
      ) : (
        <ChatFilesList {...fileViewProps} />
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
