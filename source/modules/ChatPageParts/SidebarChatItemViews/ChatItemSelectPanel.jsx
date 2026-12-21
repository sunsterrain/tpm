import { OverlappingSquaresIcon } from "../../icons/OverlappingSquaresIcon.jsx";
import { TagIcon } from "../../icons/TagIcon.jsx";
import { EditPencilIcon } from "../../icons/EditPencilIcon.jsx";
import { ArchiveBoxIcon } from "../../icons/ArchiveBoxIcon.jsx";
import { MoreVerticalIcon } from "../../icons/MoreVerticalIcon.jsx";
import { StarOutlineIcon } from "../../icons/StarOutlineIcon.jsx";
import { StarFilledIcon } from "../../icons/StarFilledIcon.jsx";
import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { FolderMoveIcon, DocumentExportIcon } from "../../ChatPage.jsx";
import { DateTimeFormatting } from "../../i18n/DateTimeFormatting.jsx";
import { ShareIcon } from "../../icons/ClockSearchAndUtilityIcons.jsx";
import { ArchiveDownloadIcon } from "../../agents/SkillInstallationDialog.jsx";
import { SidebarThemedIconButton } from "../../ui/SidebarIconButton.jsx";
import { WarningTriangleIcon } from "../../Account.jsx";
import { ModelAndProviderIcons } from "../../providers/ModelAndProviderIcons.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { joinClassNames, nameToHexColor } from "../../ChatUtilities.jsx";
import ReactTextareaAutosizeReactTextareaAutosize from "react-textarea-autosize";
import { i18n } from "@lingui/core";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import { Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Field } from "../../components/ui/Field.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Button } from "../../components/ui/Button.jsx";
export function renderChatItemSelectPanel({
  selected,
  chat,
  S: S10,
  onSelect,
  z: value,
  thin,
  loading,
  onCheck,
  checked,
  overrideBotAvatarURL,
  fallbackAvatarURL,
  A: A10,
  M: M10,
  R: R10,
  U: U10,
  I: I10,
  highlightedTitle,
  syncFailureReason,
  F: F10,
  onDelete,
  P: P10,
  onUnarchive,
  D: D10,
  onOpenTagsPopup,
  onMoveToFolder,
  onDuplicate,
  onArchive,
  onExport,
  showShareMenu,
  onOpenShareChatPopup,
  onSelectTag,
  highlightedPreview,
}) {
  return (
    <div
      data-element-id={`${selected ? "selected" : "custom"}-chat-item`}
      data-element-key={chat.id}
      onClick={() => {
        S10 || onSelect?.(chat);
      }}
      className={joinClassNames(
        (({ selected: selected2 }) =>
          "always-dark" === value
            ? selected2
              ? "bg-white/20 text-white"
              : "text-white pointer-fine:hover:bg-white/10 sm:active:bg-white/20"
            : selected2
              ? "bg-slate-900/15 text-slate-900 dark:bg-white/20 dark:text-white"
              : "pointer-fine:hover:bg-slate-900/10 sm:active:bg-slate-900/15 dark:text-white pointer-fine:dark:hover:bg-white/10 sm:dark:active:bg-white/20")(
          {
            selected,
          },
        ),
        thin ? "rounded-lg" : "rounded-xl",
        "p-2 flex items-center justify-start gap-x-2 min-w-0 w-full text-sm group cursor-default",
      )}
      role="button"
      tabIndex="0"
      onKeyDown={(event) => {
        if ("Enter" === event.key || " " === event.key) {
          event.preventDefault();
          event.currentTarget?.click();
        }
      }}
    >
      {loading ? (
        <div
          className={joinClassNames(
            "flex items-center justify-center flex-shrink-0",
            thin ? "h-4 w-4 " : "h-9 w-9 ",
          )}
        >
          <LoadingSpinner />
        </div>
      ) : onCheck ? (
        <div
          data-element-id="chat-item-select-panel"
          className={""}
          onClick={(event) => event.stopPropagation()}
        >
          <div
            data-element-id="chat-item-select-button"
            onClick={(event) => onCheck(chat, event)}
          >
            <div className="pointer-events-none">
              <Field
                as="input"
                data-element-id="chat-item-select-checkbox"
                type="checkbox"
                checked={checked}
                onChange={() => {}}
                variant="soft"
                scale="box"
                rounded="lg"
                layout="none"
                className="appearance-none focus:ring-0 focus:ring-offset-0 focus-visible:outline-none focus-visible:ring-0"
              />
            </div>
          </div>
        </div>
      ) : thin ? null : (
        <div className="text-gray-300 flex-shrink-0">
          {chat.character?.avatarURL ? (
            <ResolvedImageAndCharacterAvatar
              character={chat.character}
              size="rounded-medium"
            />
          ) : overrideBotAvatarURL ? (
            <ModelAndProviderIcons
              size="rounded-medium"
              defaultURL={overrideBotAvatarURL}
            />
          ) : (
            <ModelAndProviderIcons
              size="rounded-medium"
              model={chat.model}
              defaultURL={chat.modelInfo?.iconUrl || fallbackAvatarURL}
            />
          )}
        </div>
      )}
      <Stack layout="column" fullWidth minZero className="gap-y-1 text-start">
        <Stack layout="row" align="center" justify="center" className="gap-2.5">
          {S10 ? (
            <ReactTextareaAutosizeReactTextareaAutosize
              data-element-id="chat-item-title-textarea"
              dir="auto"
              type="text"
              ref={A10}
              value={M10}
              onMouseDown={(event) => {
                event.stopPropagation();
              }}
              onTouchStart={(event) => {
                event.stopPropagation();
              }}
              onKeyDown={(event) => {
                event.stopPropagation();
                if ("Enter" === event.key) {
                  event.preventDefault();
                  R10();
                }
                if ("Escape" === event.key) {
                  event.preventDefault();
                  U10();
                }
              }}
              onChange={(event) => I10(event.target.value)}
              className={joinClassNames(
                "always-dark" === value
                  ? "text-white bg-gray-900"
                  : "selection:bg-blue-300 dark:selection:bg-blue-800 text-slate-900 bg-white dark:text-white dark:bg-gray-900",
                "text-base sm:text-sm font-medium rounded px-0.5 py-px border-0 ring-2 ring-blue-600 focus:ring-2 w-full",
              )}
            />
          ) : (
            <div
              className={joinClassNames(
                "truncate w-full text-sm [unicode-bidi:plaintext]",
                selected ? "font-semibold" : "font-normal",
                chat.title ? "" : "italic",
              )}
            >
              {highlightedTitle ||
                M10 ||
                i18n._({
                  id: "q2-WzE",
                })}
            </div>
          )}
          {syncFailureReason ? (
            <Text
              as="span"
              tone="error"
              className="flex-shrink-0"
              role="img"
              aria-label={F10()}
              data-tooltip-id="global"
              data-tooltip-content={F10()}
            >
              <WarningTriangleIcon className="w-4 h-4" />
            </Text>
          ) : null}
          <Stack
            layout="row"
            align="center"
            justify="start"
            className="gap-1.5"
          >
            {S10 ? (
              <Stack
                layout="row"
                align="center"
                justify="center"
                className="gap-x-0.5"
              >
                <SidebarThemedIconButton
                  data-element-id="chat-item-title-confirm-button"
                  icon={CheckIcon}
                  onClick={R10}
                  size="small"
                  aria-label={i18n._({
                    id: "WADQsp",
                  })}
                />
                <SidebarThemedIconButton
                  data-element-id="chat-item-title-cancel-button"
                  icon={CloseIcon}
                  onClick={U10}
                  size="small"
                  aria-label={i18n._({
                    id: "ifkrYE",
                  })}
                />
              </Stack>
            ) : (
              <div
                data-element-id="chat-item-actions-panel"
                onClick={(event) => event.stopPropagation()}
              >
                <Menu as={React.Fragment}>
                  {({ open }) => (
                    <Stack
                      data-open={open}
                      layout="row"
                      align="center"
                      justify="center"
                      className="group"
                    >
                      <ConfirmationButton
                        data-element-id="chat-item-delete-button"
                        onConfirmed={() => onDelete(chat.id)}
                        className={joinClassNames(
                          "always-dark" === value
                            ? "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400"
                            : "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/15 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-50",
                          "pointer-fine:opacity-0 pointer-fine:w-0 flex items-center justify-center p-1 rounded-md text-sm leading-none cursor-default transition-all pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto",
                        )}
                        aria-label={i18n._({
                          id: "pKnsVf",
                        })}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "pKnsVf",
                        })}
                      >
                        <TrashIcon className="w-5 h-5 md:w-4 md:h-4" />
                      </ConfirmationButton>
                      {chat.archivedAt ? null : (
                        <button
                          data-element-id="chat-item-favorite-button"
                          aria-label={
                            chat.favoritedAt
                              ? i18n._({
                                  id: "MlM6IH",
                                })
                              : i18n._({
                                  id: "Uh3UT-",
                                })
                          }
                          data-tooltip-id="global"
                          data-tooltip-content={
                            chat.favoritedAt
                              ? i18n._({
                                  id: "MlM6IH",
                                })
                              : i18n._({
                                  id: "Uh3UT-",
                                })
                          }
                          onClick={P10}
                          className={joinClassNames(
                            "always-dark" === value
                              ? "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400"
                              : "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/15 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-50",
                            "flex items-center justify-center aspect-square p-1 hover:bg-white/20 rounded-md cursor-default flex-shrink-0",
                            chat.favoritedAt
                              ? ""
                              : "pointer-fine:opacity-0 pointer-fine:w-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto",
                          )}
                        >
                          {chat.favoritedAt ? (
                            <StarFilledIcon className="text-amber-400 w-5 h-5 md:w-4 md:h-4" />
                          ) : (
                            <StarOutlineIcon className="w-5 h-5 md:w-4 md:h-4" />
                          )}
                        </button>
                      )}
                      <MenuButton
                        data-element-id="chat-item-menu-button"
                        aria-label={i18n._({
                          id: "t-yDOf",
                        })}
                        className={joinClassNames(
                          "always-dark" === value
                            ? "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400"
                            : "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/15 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-50",
                          "pointer-fine:opacity-0 pointer-fine:w-0 flex items-center justify-center aspect-square p-1 rounded-md cursor-default transition-all pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto",
                        )}
                      >
                        <MoreVerticalIcon className="w-5 h-5 md:w-4 md:h-4" />
                      </MenuButton>
                      <Transition
                        as={React.Fragment}
                        enter="transition ease-out duration-100"
                        enterFrom="transform opacity-0 scale-95"
                        enterTo="transform opacity-100 scale-100"
                        leave="transition ease-in duration-75"
                        leaveFrom="transform opacity-100 scale-100"
                        leaveTo="transform opacity-0 scale-95"
                      >
                        <MenuItems
                          data-element-id="chat-item-menu"
                          modal={false}
                          anchor="bottom end"
                          className="z-[70] rounded-xl bg-white  dark:bg-[--main-dark-popup-color] shadow-lg ring-opacity-5 focus:outline-none  ring-1 ring-slate-200 dark:ring-white/[15%] p-2"
                        >
                          {chat.archivedAt ? (
                            <MenuItem>
                              <button
                                data-element-id="chat-item-unarchive-menu-item"
                                className={joinClassNames(
                                  "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                                  "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white",
                                )}
                                onClick={() => onUnarchive(chat.id)}
                                aria-label={i18n._({
                                  id: "rOtf7B",
                                })}
                              >
                                <ArchiveBoxIcon className="w-4 h-4" />
                                <span>
                                  <Trans id="5JOLV9" />
                                </span>
                              </button>
                            </MenuItem>
                          ) : (
                            <ReactJsxRuntime.Fragment>
                              <MenuItem>
                                <button
                                  data-element-id="edit-title-button"
                                  onClick={D10}
                                  className={joinClassNames(
                                    "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white",
                                    "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                                  )}
                                >
                                  <EditPencilIcon className="w-4 h-4" />
                                  <span>
                                    <Trans id="8V61zL" />
                                  </span>
                                </button>
                              </MenuItem>
                              <MenuItem>
                                <button
                                  data-element-id="chat-item-tags-menu-item"
                                  onClick={() => onOpenTagsPopup?.(chat)}
                                  className={joinClassNames(
                                    "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white",
                                    "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                                  )}
                                >
                                  <TagIcon className="w-4 h-4" />
                                  <span>
                                    {chat.tags?.length ? (
                                      <Trans id="ZRx6Ce" />
                                    ) : (
                                      <Trans id="IKoyMv" />
                                    )}
                                  </span>
                                </button>
                              </MenuItem>
                              <MenuItem>
                                <button
                                  data-element-id="move-to-folder-button"
                                  className={joinClassNames(
                                    "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                                    "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white",
                                  )}
                                  onClick={() => {
                                    onMoveToFolder?.(chat);
                                  }}
                                >
                                  <FolderMoveIcon className="w-4 h-4" />
                                  <span>
                                    <Trans id="_DMBqC" />
                                  </span>
                                </button>
                              </MenuItem>
                              <MenuItem>
                                <button
                                  data-element-id="duplicate-chat-button"
                                  onClick={() => onDuplicate(chat.id)}
                                  className={joinClassNames(
                                    "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                                    "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white",
                                  )}
                                >
                                  <OverlappingSquaresIcon className="w-4 h-4" />
                                  <span>
                                    <Trans id="euc6Ns" />
                                  </span>
                                </button>
                              </MenuItem>
                              <MenuItem>
                                <button
                                  data-element-id="archive-chat-button"
                                  className={joinClassNames(
                                    "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                                    "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white",
                                  )}
                                  onClick={() => onArchive(chat.id)}
                                >
                                  <ArchiveDownloadIcon className="w-4 h-4" />
                                  <span>
                                    <Trans id="B495Gs" />
                                  </span>
                                </button>
                              </MenuItem>
                            </ReactJsxRuntime.Fragment>
                          )}
                          <MenuItem>
                            <button
                              data-element-id="export-chat-button"
                              className={joinClassNames(
                                "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                                "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white",
                              )}
                              onClick={() => onExport(chat.id)}
                            >
                              <DocumentExportIcon className="w-4 h-4" />
                              <span>
                                <Trans id="GS-Mus" />
                              </span>
                            </button>
                          </MenuItem>
                          {showShareMenu ? (
                            <MenuItem>
                              <button
                                data-element-id="share-chat-button"
                                className={joinClassNames(
                                  "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                                  "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white",
                                )}
                                onClick={() => onOpenShareChatPopup(chat.id)}
                              >
                                <ShareIcon className="w-4 h-4" />
                                <span>
                                  <Trans id="Z8lGw6" />
                                </span>
                              </button>
                            </MenuItem>
                          ) : null}
                        </MenuItems>
                      </Transition>
                    </Stack>
                  )}
                </Menu>
              </div>
            )}
          </Stack>
        </Stack>
        {thin ? null : (
          <Stack
            layout="row"
            align="center"
            justify="between"
            className="gap-x-1.5"
          >
            {chat.tags?.length ? (
              <Stack fullWidth grow minZero className="h-5">
                <div
                  data-element-id="chat-item-tags-list"
                  style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                  }}
                  className="flex items-center text-xs text-gray-400 font-normal space-x-1 overflow-x-auto"
                >
                  {chat.tags.map((tag, index) => (
                    <React.Fragment key={tag.id}>
                      <Button
                        data-element-id="chat-item-tag-button"
                        data-element-key={tag.id}
                        onClick={(event) => {
                          event.stopPropagation();
                          onSelectTag(tag);
                        }}
                        style={{
                          backgroundColor: nameToHexColor(tag.name),
                        }}
                        rounded="sm"
                        scale="xs"
                        cursor="default"
                        wrap="nowrap"
                        className="text-white px-1 py-[2px] hover:opacity-70"
                      >
                        {tag.name}
                      </Button>
                    </React.Fragment>
                  ))}
                </div>
              </Stack>
            ) : null}
            <div
              className={joinClassNames(
                "always-dark" === value
                  ? "text-white/70"
                  : "text-slate-900/70 dark:text-white/70",
                "min-w-0 flex gap-x-0.5 items-center justify-between text-xs font-normal",
              )}
            >
              {chat.tags?.length ? null : (
                <div className="truncate [unicode-bidi:plaintext]">
                  {highlightedPreview || chat?.preview?.substring?.(0, 100) || (
                    <i>
                      <Trans id="LU6cPE" />
                    </i>
                  )}
                </div>
              )}
              {chat?.lastMessageCreatedAt && (
                <Text as="span" layout="row" className="gap-x-0.5 justify-end">
                  <Text as="span" scale="xs" className="leading-4">
                    •
                  </Text>
                  <span>
                    {DateTimeFormatting(new Date(chat.lastMessageCreatedAt), {
                      format: "short",
                    })}
                  </span>
                </Text>
              )}
            </div>
          </Stack>
        )}
      </Stack>
    </div>
  );
}
