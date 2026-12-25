import { SearchInput } from "../../../shared/ui/SearchInput.jsx";
import { DatabaseIcon } from "../../../shared/icons/DatabaseIcon.jsx";
import { TrashIcon } from "../../../shared/icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.jsx";
import { DownloadIcon } from "../../../shared/icons/DownloadIcon.jsx";
import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.jsx";
import {
  CloudOffIcon,
  WidgetsIcon,
} from "../../../shared/icons/CloudOffAndGridIcons.jsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { CloudFilledIcon } from "../../../shared/icons/CloudFilledIcon.jsx";
import { useSyncSettingsEnabledMap } from "../../backup/syncPreferences.js";
import { ChatBubbleIcon } from "./ChatFilesPanelIcons.jsx";
import {
  FILE_FILTER,
  VIEW_LIST,
  isMediaMimeType,
  toTimestamp,
  VIEW_GRID,
} from "./chatFilesPanelHelpers.js";
import { EqualsIcon } from "../../../services/storage/ChatStorage.jsx";
import { SearchIcon } from "../../../shared/icons/ClockSearchAndUtilityIcons.jsx";
import { AttachmentTypeIcon } from "../../attachments/AttachmentTypeIcon.jsx";
import { AttachmentBlobUrlHook } from "../../attachments/AttachmentBlobUrlHook.jsx";
import { isImageAttachment } from "../../attachments/FileFormatAndMimeUtilities.js";
import { defaultExportSelections } from "../../backup/dataTypes.js";
import { formatBytes } from "../../../shared/utils/text.js";
import { useSession } from "../../../services/sync/Session.js";
import { i18n } from "@lingui/core";
import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { Text } from "../../../shared/ui/Text.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { CoverImage } from "../../../shared/ui/common/CoverImage.jsx";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.jsx";
import { DividedColumn } from "../../../shared/ui/common/DividedColumn.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { Dropdown } from "../../../shared/ui/Dropdown.jsx";
import { GrowingTextColumn } from "../../../shared/ui/text/GrowingTextColumn.jsx";
import { TruncatedCaption } from "../../../shared/ui/text/TruncatedCaption.jsx";
import {
  AttachmentSection,
  ChatFileActionsPanel,
  ChatFileActionsTrigger,
  ChatFileCard,
  ChatFileIconTile,
  ChatFileListRow,
  ChatFileOverlay,
  ChatFileSize,
  ChatFileTypeMark,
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
  const attachments2 =
    ["scheduled", "started"].includes(syncStatus) &&
    (syncSettingsEnabledMap.attachments ?? defaultExportSelections.attachments);
  const [id, setId] = useState(FILE_FILTER.ALL);
  const [viewMode, setViewMode] = useState(VIEW_LIST);
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [searchText, setSearchText] = useState("");
  const fileEntries = useMemo(
    () => [
      ...attachments.map((attachment) => ({
        ...attachment,
        key:
          attachment.attachmentID ||
          attachment.blobID ||
          attachment.localBlobID,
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
      (id === FILE_FILTER.MEDIA) ===
        isMediaMimeType(attachment.metadata?.type));
  const visibleFiles = useMemo(() => {
    const lowerCased = searchText.trim().toLowerCase();
    return fileEntries
      .filter(
        (fileEntry) =>
          matchesFilter(fileEntry, id) &&
          (!lowerCased ||
            (fileEntry.metadata?.name || "")
              .toLowerCase()
              .includes(lowerCased)),
      )
      .sort(
        (left, right) =>
          toTimestamp(right.createdAt) - toTimestamp(left.createdAt),
      );
  }, [fileEntries, id, searchText]);
  const fileCountByFilter = useMemo(
    () =>
      Object.fromEntries(
        Object.values(FILE_FILTER).map((item) => [
          item,
          fileEntries.filter((attachment) => matchesFilter(attachment, item))
            .length,
        ]),
      ),
    [fileEntries],
  );
  const renderText = (attachment, textClassName) => {
    const hasBlobID = !!attachment.blobID;
    const isMissing = !hasBlobID && attachments2;
    return (
      <Text
        data-tooltip-id="global"
        data-tooltip-content={
          hasBlobID
            ? i18n._({
                id: "_6R8Wm" /* Synced to cloud */,
              })
            : isMissing
              ? i18n._({
                  id: "GX2EO3" /* Syncing to cloud… */,
                })
              : i18n._({
                  id: "mMm4ha" /* Stored on this device only */,
                })
        }
        layout="inlineFlex"
        noShrink
        className={joinClassNames(textClassName)}
      >
        {hasBlobID ? (
          <CloudFilledIcon className="w-4 h-4 text-blue-600 dark:text-blue-500" />
        ) : isMissing ? (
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
    <Dropdown
      position="relative"
      onClick={(event) => event.stopPropagation()}
      onKeyDown={(event) => event.stopPropagation()}
    >
      {({ close }) => (
        <>
          <ChatFileActionsTrigger
            data-element-id="chat-files-actions-menu-button"
            aria-label={i18n._({
              id: "JcD7qf" /* More actions */,
            })}
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "7L01XJ" /* Actions */,
            })}
            className={joinClassNames(
              "data-[open]:bg-slate-900/15 dark:data-[open]:bg-white/15",
              className,
            )}
          >
            <MoreVerticalIcon className="w-4 h-4" />
          </ChatFileActionsTrigger>
          <ChatFileActionsPanel
            data-element-id="chat-files-actions-menu"
            anchor="bottom end"
            width="200"
          >
            <MenuItem>
              <button
                data-element-id="chat-files-find-in-chat-menu-item"
                type="button"
                className={buttonClassName}
                onClick={() => onOpenMessage(attachment)}
              >
                <ChatBubbleIcon aria-hidden="true" className="w-4 h-4" />
                <Trans id="pF1b7U" /* Find in chat */ />
              </button>
            </MenuItem>
            <MenuItem>
              <button
                data-element-id="chat-files-download-menu-item"
                type="button"
                className={buttonClassName}
                disabled={downloading}
                onClick={() => onDownload(attachment)}
              >
                <DownloadIcon aria-hidden="true" className="w-4 h-4" />
                <Trans id="mzI_c-" /* Download */ />
              </button>
            </MenuItem>
            {onDelete ? (
              <ConfirmationButton
                data-element-id="chat-files-delete-menu-item"
                tone="danger"
                className={joinClassNames(buttonClassName)}
                onConfirmed={() => {
                  close();
                  onDelete(attachment);
                }}
              >
                <TrashIcon aria-hidden="true" className="w-4 h-4" />
                <Trans id="cnGeoo" /* Delete */ />
              </ConfirmationButton>
            ) : null}
          </ChatFileActionsPanel>
        </>
      )}
    </Dropdown>
  );
  const getCenteredRowNode = (attachment, { iconClassName }) =>
    attachment.internal ? (
      <CenteredRow fullWidth fullHeight>
        <DatabaseIcon className={iconClassName} />
      </CenteredRow>
    ) : isImageAttachment(attachment) ? (
      <AttachmentBlobUrlHook
        attachment={{
          type: isImageAttachment(attachment)
            ? "tm_image_file"
            : "tm_blob_file",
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
              <AttachmentTypeIcon
                attachment={attachment}
                className={iconClassName}
              />
            </CenteredRow>
          )
        }
      </AttachmentBlobUrlHook>
    ) : (
      <CenteredRow fullWidth fullHeight>
        <AttachmentTypeIcon attachment={attachment} className={iconClassName} />
      </CenteredRow>
    );
  const el = (showSearchInput) =>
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
            const matches = id === item.id;
            return (
              <ChatFilesFilterButton
                data-element-id="chat-files-filter-button"
                data-element-key={item.id}
                type="button"
                aria-pressed={matches}
                onClick={() => setId(item.id)}
                className={
                  matches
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
        <Row gap="0.5" noShrink>
          <button
            data-element-id="chat-files-search-button"
            type="button"
            aria-label={i18n._({
              id: "ENYSmi" /* Search files */,
            })}
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "A1taO8" /* Search */,
            })}
            onClick={() =>
              showSearchInput ? closeSearch() : setShowSearchInput(true)
            }
            className={el(showSearchInput)}
          >
            <SearchIcon className="w-4 h-4" />
          </button>
          <button
            data-element-id="chat-files-grid-view-button"
            type="button"
            aria-label={i18n._({
              id: "5gqNQl" /* Grid view */,
            })}
            aria-pressed={viewMode === VIEW_GRID}
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "5gqNQl" /* Grid view */,
            })}
            onClick={() => setViewMode(VIEW_GRID)}
            className={el(viewMode === VIEW_GRID)}
          >
            <WidgetsIcon className="w-4 h-4" />
          </button>
          <button
            data-element-id="chat-files-list-view-button"
            type="button"
            aria-label={i18n._({
              id: "5NZpX8" /* List view */,
            })}
            aria-pressed={viewMode === VIEW_LIST}
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "5NZpX8" /* List view */,
            })}
            onClick={() => setViewMode(VIEW_LIST)}
            className={el(viewMode === VIEW_LIST)}
          >
            <EqualsIcon className="w-4 h-4" />
          </button>
        </Row>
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
        <ResponsiveGrid
          columns={{
            base: 3,
            sm: 4,
            md: 5,
          }}
          gap={2}
        >
          {visibleFiles.map((attachment) => (
            <ChatFileCard
              data-element-id="chat-files-item"
              data-element-key={attachment.key}
              cursor={attachment.internal ? "default" : "pointer"}
              role={attachment.internal ? undefined : "button"}
              tabIndex={attachment.internal ? undefined : 0}
              onClick={() => openFileMessage(attachment)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  openFileMessage(attachment);
                }
              }}
              data-tooltip-id="global"
              data-tooltip-content={
                attachment.internal
                  ? internalFileHint
                  : attachment.metadata?.name || ""
              }
              key={attachment.key}
            >
              {getCenteredRowNode(attachment, {
                iconClassName: "w-8 h-8 text-slate-400 dark:text-slate-500",
              })}
              {isMediaMimeType(attachment.metadata?.type) ? null : (
                <AttachmentSection>
                  <TruncatedCaption weight="medium" tone="heading">
                    {attachment.metadata?.name ||
                      i18n._({
                        id: "MZLSHw" /* attachment */,
                      })}
                  </TruncatedCaption>
                  {attachment.internal ? (
                    <TruncatedCaption>
                      {formatBytes(attachment.metadata.size)}
                    </TruncatedCaption>
                  ) : null}
                </AttachmentSection>
              )}
              {attachment.internal ? null : (
                <>
                  <ChatFileTypeMark>{renderText(attachment)}</ChatFileTypeMark>
                  <ChatFileOverlay>
                    <Text tone="white" scale="xs" truncate>
                      {attachment.metadata?.name || ""}
                    </Text>
                    {renderMenu(
                      attachment,
                      "text-white hover:bg-white/20 active:bg-white/30 shrink-0",
                    )}
                  </ChatFileOverlay>
                </>
              )}
            </ChatFileCard>
          ))}
        </ResponsiveGrid>
      ) : (
        <DividedColumn>
          {visibleFiles.map((attachment) => (
            <ChatFileListRow
              data-element-id="chat-files-item"
              data-element-key={attachment.key}
              key={attachment.key}
            >
              <button
                type="button"
                className={joinClassNames(
                  "py-2 px-2 flex items-center gap-3 flex-1 min-w-0",
                  attachment.internal ? "cursor-default" : "",
                )}
                onClick={() => openFileMessage(attachment)}
                {...(attachment.internal
                  ? {
                      "data-tooltip-id": "global",
                      "data-tooltip-content": internalFileHint,
                    }
                  : {})}
              >
                <ChatFileIconTile>
                  {getCenteredRowNode(attachment, {
                    iconClassName: "w-4 h-4 text-slate-500 dark:text-slate-400",
                  })}
                </ChatFileIconTile>
                <GrowingTextColumn layout="start" gap="0.5">
                  <Text weight="medium" scale="sm" truncate>
                    {attachment.metadata?.name ||
                      i18n._({
                        id: "MZLSHw" /* attachment */,
                      })}
                  </Text>
                  <ChatFileSize>
                    {formatBytes(attachment.metadata?.size || 0)}
                  </ChatFileSize>
                </GrowingTextColumn>
              </button>
              {attachment.internal ? null : (
                <Row gap="1" px="2">
                  {renderText(attachment, "p-2")}
                  {renderMenu(
                    attachment,
                    "hover:bg-slate-900/10 dark:hover:bg-white/10 active:bg-slate-900/15 dark:active:bg-white/15",
                  )}
                </Row>
              )}
            </ChatFileListRow>
          ))}
        </DividedColumn>
      )}
    </Column>
  );
}
