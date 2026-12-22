import { SearchInput } from "../../ui/SearchInput.jsx";
import { DatabaseIcon } from "../../icons/DatabaseIcon.jsx";
import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { DownloadIcon } from "../../icons/DownloadIcon.jsx";
import { MoreVerticalIcon } from "../../icons/MoreVerticalIcon.jsx";
import { CloudOffIcon } from "../../icons/CloudOffAndGridIcons.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { CloudFilledIcon } from "../../icons/CloudFilledIcon.jsx";
import {
  FILE_FILTER,
  useSyncSettingsEnabledMap,
  VIEW_LIST,
  isMediaMimeType,
  toTimestamp,
  ChatBubbleIcon,
  VIEW_GRID,
} from "../ChatFilesPanel.jsx";
import { EqualsIcon } from "../../ChatStorage.jsx";
import { WidgetsIcon } from "../../icons/CloudOffAndGridIcons.jsx";
import { SearchIcon } from "../../icons/ClockSearchAndUtilityIcons.jsx";
import { AttachmentTypeIcon } from "../../attachments/AttachmentTypeIcon.jsx";
import { AttachmentBlobUrlHook } from "../../attachments/AttachmentBlobUrlHook.jsx";
import { isImageAttachment } from "../../attachments/FileFormatAndMimeUtilities.jsx";
import {
  defaultExportSelections,
  joinClassNames,
  formatBytes,
} from "../../ChatUtilities.jsx";
import { useSession } from "../../Session.jsx";
import { i18n } from "@lingui/core";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Text } from "../../components/ui/Text.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { CoverImage } from "../../components/common/CoverImage.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { DividedColumn } from "../../components/common/DividedColumn.jsx";
export function ChatFileActions({
  attachments,
  internalDataSize,
  onOpenMessage,
  onDownload,
  onDelete,
  downloading,
}) {
  let items = [
      {
        label: i18n._({
          id: "N40H-G",
        }),
        id: FILE_FILTER.ALL,
      },
      {
        label: i18n._({
          id: "xYilR2",
        }),
        id: FILE_FILTER.MEDIA,
      },
      {
        label: i18n._({
          id: "E_muDO",
        }),
        id: FILE_FILTER.DOCUMENTS,
      },
    ],
    syncStatus = useSession()?.syncStatus,
    [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({}),
    attachments2 =
      ["scheduled", "started"].includes(syncStatus) &&
      (syncSettingsEnabledMap.attachments ??
        defaultExportSelections.attachments),
    [state, setState] = React.useState(FILE_FILTER.ALL),
    [state2, setState2] = React.useState(VIEW_LIST),
    [flag, setFlag] = React.useState(false),
    [value, setValue] = React.useState(""),
    items2 = React.useMemo(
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
                    id: "73kBI8",
                  }),
                  size: internalDataSize,
                },
              },
            ]),
      ],
      [attachments, internalDataSize],
    ),
    value2 = i18n._({
      id: "xNzQOd",
    }),
    callback = (value3) => {
      value3.internal || onOpenMessage(value3);
    },
    callback2 = (value3, value4) =>
      value4 === FILE_FILTER.ALL ||
      (!value3.internal &&
        (value4 === FILE_FILTER.MEDIA) ===
          isMediaMimeType(value3.metadata?.type)),
    items3 = React.useMemo(() => {
      let lowerCased = value.trim().toLowerCase();
      return items2
        .filter(
          (item) =>
            callback2(item, state) &&
            (!lowerCased ||
              (item.metadata?.name || "").toLowerCase().includes(lowerCased)),
        )
        .sort(
          (left, right) =>
            toTimestamp(right.createdAt) - toTimestamp(left.createdAt),
        );
    }, [items2, state, value]),
    value5 = React.useMemo(
      () =>
        Object.fromEntries(
          Object.values(FILE_FILTER).map((item) => [
            item,
            items2.filter((item2) => callback2(item2, item)).length,
          ]),
        ),
      [items2],
    ),
    callback3 = (value3, value4) => {
      let isMissing = !!value3.blobID,
        isMissing2 = !isMissing && attachments2;
      return (
        <Text
          data-tooltip-id="global"
          data-tooltip-content={
            isMissing
              ? i18n._({
                  id: "_6R8Wm",
                })
              : isMissing2
                ? i18n._({
                    id: "GX2EO3",
                  })
                : i18n._({
                    id: "mMm4ha",
                  })
          }
          layout="inlineFlex"
          noShrink
          className={joinClassNames(value4)}
        >
          {isMissing ? (
            <CloudFilledIcon className="w-4 h-4 text-blue-600 dark:text-blue-500" />
          ) : isMissing2 ? (
            <LoadingSpinner className="w-4 h-4 text-slate-400 dark:text-slate-500" />
          ) : (
            <CloudOffIcon className="w-4 h-4 text-slate-400 dark:text-slate-500" />
          )}
        </Text>
      );
    },
    text =
      "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full rounded-[10px] antialiased flex-none text-sm flex items-center gap-2 truncate px-2 py-2 cursor-pointer hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 disabled:opacity-50 disabled:cursor-not-allowed",
    callback4 = (value3, value4) => (
      <Menu
        as="div"
        className="relative"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => event.stopPropagation()}
      >
        {({ close }) => (
          <ReactJsxRuntime.Fragment>
            <MenuButton
              data-element-id="chat-files-actions-menu-button"
              aria-label={i18n._({
                id: "JcD7qf",
              })}
              data-tooltip-id="global"
              data-tooltip-content={i18n._({
                id: "7L01XJ",
              })}
              className={joinClassNames(
                "p-2 aspect-square rounded-lg transition-colors flex items-center justify-center data-[open]:bg-slate-900/15 dark:data-[open]:bg-white/15",
                value4,
              )}
            >
              <MoreVerticalIcon className="w-4 h-4" />
            </MenuButton>
            <MenuItems
              data-element-id="chat-files-actions-menu"
              anchor="bottom end"
              className="mt-1 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:4px] dark:bg-[--main-dark-popup-color] z-[80] w-[200px] rounded-[16px] bg-white shadow-lg focus:outline-none"
            >
              <MenuItem>
                <button
                  data-element-id="chat-files-find-in-chat-menu-item"
                  type="button"
                  className={text}
                  onClick={() => onOpenMessage(value3)}
                >
                  <ChatBubbleIcon aria-hidden="true" className="w-4 h-4" />
                  <Trans id="pF1b7U" />
                </button>
              </MenuItem>
              <MenuItem>
                <button
                  data-element-id="chat-files-download-menu-item"
                  type="button"
                  className={text}
                  disabled={downloading}
                  onClick={() => onDownload(value3)}
                >
                  <DownloadIcon aria-hidden="true" className="w-4 h-4" />
                  <Trans id="mzI_c-" />
                </button>
              </MenuItem>
              {onDelete ? (
                <ConfirmationButton
                  data-element-id="chat-files-delete-menu-item"
                  className={joinClassNames(
                    text,
                    "text-red-600 dark:text-red-400",
                  )}
                  onConfirmed={() => {
                    close();
                    onDelete(value3);
                  }}
                >
                  <TrashIcon aria-hidden="true" className="w-4 h-4" />
                  <Trans id="cnGeoo" />
                </ConfirmationButton>
              ) : null}
            </MenuItems>
          </ReactJsxRuntime.Fragment>
        )}
      </Menu>
    ),
    callback5 = (value3, { iconClassName }) =>
      value3.internal ? (
        <Stack
          fullWidth
          fullHeight
          layout="row"
          align="center"
          justify="center"
        >
          <DatabaseIcon className={iconClassName} />
        </Stack>
      ) : isImageAttachment(value3) ? (
        <AttachmentBlobUrlHook
          attachment={{
            type: isImageAttachment(value3) ? "tm_image_file" : "tm_blob_file",
            metadata: {
              ...value3.metadata,
              ...(value3.localBlobID
                ? {
                    localBlobID: value3.localBlobID,
                  }
                : {}),
            },
            ...(value3.syncURL
              ? {
                  sync: {
                    url: value3.syncURL,
                    blobID: value3.blobID,
                  },
                }
              : {}),
          }}
          passErrorToChildren={true}
        >
          {({ blobURL, error }) =>
            blobURL && !error ? (
              <CoverImage src={blobURL} alt={value3.metadata?.name || ""} />
            ) : (
              <Stack
                fullWidth
                fullHeight
                layout="row"
                align="center"
                justify="center"
              >
                <AttachmentTypeIcon
                  attachment={value3}
                  className={iconClassName}
                />
              </Stack>
            )
          }
        </AttachmentBlobUrlHook>
      ) : (
        <Stack
          fullWidth
          fullHeight
          layout="row"
          align="center"
          justify="center"
        >
          <AttachmentTypeIcon attachment={value3} className={iconClassName} />
        </Stack>
      ),
    el = (value3) =>
      joinClassNames(
        "p-2 rounded-lg transition-colors flex items-center justify-center focus-visible:outline-blue-500 focus-visible:outline-offset-2",
        value3
          ? "bg-slate-900/10 text-slate-900 dark:bg-white/20 dark:text-white"
          : "text-slate-500 hover:bg-slate-900/10 dark:text-slate-400 dark:hover:bg-white/10",
      ),
    callback6 = () => {
      setFlag(false);
      setValue("");
    };
  return (
    <Stack data-element-id="chat-files-filter-list" layout="column" gap="4">
      <Stack layout="row" align="center" gap="2">
        <Stack
          layout="row"
          align="center"
          gap="1.5"
          overflow="xAuto"
          className="no-scrollbar grow"
        >
          {items.map((item) => {
            let matches = state === item.id;
            return (
              <Button
                data-element-id="chat-files-filter-button"
                data-element-key={item.id}
                type="button"
                aria-pressed={matches}
                onClick={() => setState(item.id)}
                rounded="full"
                weight="medium"
                transition="all"
                scale="sm"
                padding="compact"
                wrap="nowrap"
                outlineOffset
                className={joinClassNames(
                  "focus-visible:outline-blue-500",
                  matches
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "text-gray-600 hover:text-black bg-gray-100 hover:bg-gray-200 dark:text-gray-200 dark:hover:text-white dark:bg-gray-700 dark:hover:bg-gray-600",
                )}
                key={item.id}
              >
                {item.label}
                {" ("}
                {value5[item.id]})
              </Button>
            );
          })}
        </Stack>
        <Stack layout="row" align="center" gap="0.5" noShrink>
          <button
            data-element-id="chat-files-search-button"
            type="button"
            aria-label={i18n._({
              id: "ENYSmi",
            })}
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "A1taO8",
            })}
            onClick={() => (flag ? callback6() : setFlag(true))}
            className={el(flag)}
          >
            <SearchIcon className="w-4 h-4" />
          </button>
          <button
            data-element-id="chat-files-grid-view-button"
            type="button"
            aria-label={i18n._({
              id: "5gqNQl",
            })}
            aria-pressed={state2 === VIEW_GRID}
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "5gqNQl",
            })}
            onClick={() => setState2(VIEW_GRID)}
            className={el(state2 === VIEW_GRID)}
          >
            <WidgetsIcon className="w-4 h-4" />
          </button>
          <button
            data-element-id="chat-files-list-view-button"
            type="button"
            aria-label={i18n._({
              id: "5NZpX8",
            })}
            aria-pressed={state2 === VIEW_LIST}
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "5NZpX8",
            })}
            onClick={() => setState2(VIEW_LIST)}
            className={el(state2 === VIEW_LIST)}
          >
            <EqualsIcon className="w-4 h-4" />
          </button>
        </Stack>
      </Stack>
      {flag ? (
        <SearchInput
          data-element-id="chat-files-search-input"
          autoFocus={true}
          placeholder={i18n._({
            id: "tKpj8Q",
          })}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            event.key === "Escape" && callback6();
          }}
        />
      ) : null}
      {items3.length === 0 ? (
        <Stack
          py="10"
          textAlign="center"
          textSize="sm"
          className="text-slate-500 dark:text-slate-400"
        >
          {items2.length === 0 ? <Trans id="hxASOt" /> : <Trans id="sVa9ZP" />}
        </Stack>
      ) : state2 === VIEW_GRID ? (
        <ResponsiveGrid
          columns={{
            base: 3,
            sm: 4,
            md: 5,
          }}
          gap={2}
        >
          {items3.map((item) => (
            <Stack
              data-element-id="chat-files-item"
              data-element-key={item.key}
              position="relative"
              rounded="xl"
              overflow="hidden"
              bordered
              squareAspect
              group
              className={joinClassNames(
                "bg-slate-100 dark:bg-white/10 border-slate-200 dark:border-white/15",
                item.internal ? "cursor-default" : "cursor-pointer",
              )}
              role={item.internal ? undefined : "button"}
              tabIndex={item.internal ? undefined : 0}
              onClick={() => callback(item)}
              onKeyDown={(event) => {
                (event.key === "Enter" || event.key === " ") && callback(item);
              }}
              data-tooltip-id="global"
              data-tooltip-content={
                item.internal ? value2 : item.metadata?.name || ""
              }
              key={item.key}
            >
              {callback5(item, {
                iconClassName: "w-8 h-8 text-slate-400 dark:text-slate-500",
              })}
              {isMediaMimeType(item.metadata?.type) ? null : (
                <Stack
                  position="absolute"
                  className="inset-x-0 bottom-0"
                  px="2"
                  pb="2"
                  textAlign="center"
                >
                  <Text
                    block
                    scale="xs"
                    weight="medium"
                    className="text-slate-700 dark:text-slate-200"
                    truncate
                  >
                    {item.metadata?.name ||
                      i18n._({
                        id: "MZLSHw",
                      })}
                  </Text>
                  {item.internal ? (
                    <Text block scale="xs" tone="soft" truncate>
                      {formatBytes(item.metadata.size)}
                    </Text>
                  ) : null}
                </Stack>
              )}
              {item.internal ? null : (
                <ReactJsxRuntime.Fragment>
                  <div className="absolute top-1.5 end-1.5 w-6 h-6 rounded-md bg-white/90 dark:bg-black/60 flex items-center justify-center">
                    {callback3(item)}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between gap-1">
                    <Text className="text-white" scale="xs" truncate>
                      {item.metadata?.name || ""}
                    </Text>
                    {callback4(
                      item,
                      "text-white hover:bg-white/20 active:bg-white/30 shrink-0",
                    )}
                  </div>
                </ReactJsxRuntime.Fragment>
              )}
            </Stack>
          ))}
        </ResponsiveGrid>
      ) : (
        <DividedColumn>
          {items3.map((item) => (
            <div
              data-element-id="chat-files-item"
              data-element-key={item.key}
              className="hover:bg-slate-900/10 active:bg-slate-900/20 dark:hover:bg-white/15 dark:active:bg-white/20 flex items-center justify-between sm:gap-2 hover:rounded-xl transition-all"
              key={item.key}
            >
              <button
                type="button"
                className={joinClassNames(
                  "py-2 px-2 flex items-center gap-3 flex-1 min-w-0",
                  item.internal ? "cursor-default" : "",
                )}
                onClick={() => callback(item)}
                {...(item.internal
                  ? {
                      "data-tooltip-id": "global",
                      "data-tooltip-content": value2,
                    }
                  : {})}
              >
                <span className="w-9 h-9 shrink-0 rounded-lg overflow-hidden bg-slate-900/5 dark:bg-white/10 flex items-center justify-center">
                  {callback5(item, {
                    iconClassName: "w-4 h-4 text-slate-500 dark:text-slate-400",
                  })}
                </span>
                <Text
                  layout="start"
                  grow
                  minZero
                  flex
                  className="flex-col"
                  gap="0.5"
                >
                  <Text weight="medium" scale="sm" truncate>
                    {item.metadata?.name ||
                      i18n._({
                        id: "MZLSHw",
                      })}
                  </Text>
                  <Text scale="sm" tone="soft" truncate nowrap>
                    {formatBytes(item.metadata?.size || 0)}
                  </Text>
                </Text>
              </button>
              {item.internal ? null : (
                <Stack layout="row" align="center" gap="1" px="2">
                  {callback3(item, "p-2")}
                  {callback4(
                    item,
                    "hover:bg-slate-900/10 dark:hover:bg-white/10 active:bg-slate-900/15 dark:active:bg-white/15",
                  )}
                </Stack>
              )}
            </div>
          ))}
        </DividedColumn>
      )}
    </Stack>
  );
}
