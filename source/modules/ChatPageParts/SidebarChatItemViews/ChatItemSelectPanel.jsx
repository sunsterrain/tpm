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
import { nameToHexColor } from "../../ChatUtilities.jsx";
import TextareaAutosize from "react-textarea-autosize";
import { i18n } from "@lingui/core";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import { Trans } from "@lingui/react";
import { Fragment } from "react";
import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { Field } from "../../components/ui/Field.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { InlineRow } from "../../components/ui/InlineRow.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { IconButton } from "../../components/ui/IconButton.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
export function ChatItemSelectPanel({
  selected,
  chat,
  isRenaming,
  onSelect,
  resolvedSidebarTheme,
  thin,
  loading,
  onCheck,
  checked,
  overrideBotAvatarURL,
  fallbackAvatarURL,
  titleInputRef,
  chatTitle,
  saveTitle,
  cancelRename,
  setState,
  highlightedTitle,
  syncFailureReason,
  getSyncFailureLabel,
  onDelete,
  handleGlobal,
  onUnarchive,
  updateFlag,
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
    <Row
      data-element-id={`${selected ? "selected" : "custom"}-chat-item`}
      data-element-key={chat.id}
      onClick={() => {
        if (!isRenaming) {
          onSelect?.(chat);
        }
      }}
      justify="start"
      fullWidth
      minZero
      padding="2"
      textSize="sm"
      gapX="2"
      group
      cursor="default"
      className={joinClassNames(
        (({ selected }) =>
          resolvedSidebarTheme === "always-dark"
            ? selected
              ? "bg-white/20 text-white"
              : "text-white pointer-fine:hover:bg-white/10 sm:active:bg-white/20"
            : selected
              ? "bg-slate-900/15 text-slate-900 dark:bg-white/20 dark:text-white"
              : "pointer-fine:hover:bg-slate-900/10 sm:active:bg-slate-900/15 dark:text-white pointer-fine:dark:hover:bg-white/10 sm:dark:active:bg-white/20")(
          {
            selected,
          },
        ),
        thin ? "rounded-lg" : "rounded-xl",
      )}
      role="button"
      tabIndex="0"
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          event.currentTarget?.click();
        }
      }}
    >
      {loading ? (
        <CenteredRow
          shrinkNone
          className={joinClassNames(thin ? "h-4 w-4 " : "h-9 w-9 ")}
        >
          <LoadingSpinner />
        </CenteredRow>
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
      <Column gapY="1" textAlign="start" fullWidth minZero>
        <CenteredRow gap="2.5">
          {isRenaming ? (
            <TextareaAutosize
              data-element-id="chat-item-title-textarea"
              dir="auto"
              type="text"
              ref={titleInputRef}
              value={chatTitle}
              onMouseDown={(event) => {
                event.stopPropagation();
              }}
              onTouchStart={(event) => {
                event.stopPropagation();
              }}
              onKeyDown={(event) => {
                event.stopPropagation();
                if (event.key === "Enter") {
                  event.preventDefault();
                  saveTitle();
                }
                if (event.key === "Escape") {
                  event.preventDefault();
                  cancelRename();
                }
              }}
              onChange={(event) => setState(event.target.value)}
              className={joinClassNames(
                resolvedSidebarTheme === "always-dark"
                  ? "text-white bg-gray-900"
                  : "selection:bg-blue-300 dark:selection:bg-blue-800 text-slate-900 bg-white dark:text-white dark:bg-gray-900",
                "text-base sm:text-sm font-medium rounded px-0.5 py-px border-0 ring-2 ring-blue-600 focus:ring-2 w-full",
              )}
            />
          ) : (
            <Stack
              fullWidth
              textSize="sm"
              truncate
              className={joinClassNames(
                "[unicode-bidi:plaintext]",
                selected ? "font-semibold" : "font-normal",
                chat.title ? "" : "italic",
              )}
            >
              {highlightedTitle ||
                chatTitle ||
                i18n._({
                  id: "q2-WzE" /* New Chat */,
                })}
            </Stack>
          )}
          {syncFailureReason ? (
            <Text
              className="flex-shrink-0"
              tone="error"
              role="img"
              aria-label={getSyncFailureLabel()}
              data-tooltip-id="global"
              data-tooltip-content={getSyncFailureLabel()}
            >
              <WarningTriangleIcon className="w-4 h-4" />
            </Text>
          ) : null}
          <Row justify="start" gap="1.5">
            {isRenaming ? (
              <CenteredRow gapX="0.5">
                <SidebarThemedIconButton
                  data-element-id="chat-item-title-confirm-button"
                  icon={CheckIcon}
                  onClick={saveTitle}
                  size="small"
                  aria-label={i18n._({
                    id: "WADQsp" /* Confirm changes */,
                  })}
                />
                <SidebarThemedIconButton
                  data-element-id="chat-item-title-cancel-button"
                  icon={CloseIcon}
                  onClick={cancelRename}
                  size="small"
                  aria-label={i18n._({
                    id: "ifkrYE" /* Cancel changes */,
                  })}
                />
              </CenteredRow>
            ) : (
              <div
                data-element-id="chat-item-actions-panel"
                onClick={(event) => event.stopPropagation()}
              >
                <Menu as={Fragment}>
                  {({ open }) => (
                    <CenteredRow data-open={open} group>
                      <ConfirmationButton
                        data-element-id="chat-item-delete-button"
                        onConfirmed={() => onDelete(chat.id)}
                        className={joinClassNames(
                          resolvedSidebarTheme === "always-dark"
                            ? "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400"
                            : "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/15 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-50",
                          "pointer-fine:opacity-0 pointer-fine:w-0 flex items-center justify-center p-1 rounded-md text-sm leading-none cursor-default transition-all pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto",
                        )}
                        aria-label={i18n._({
                          id: "pKnsVf" /* Delete Chat */,
                        })}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "pKnsVf" /* Delete Chat */,
                        })}
                      >
                        <TrashIcon className="w-5 h-5 md:w-4 md:h-4" />
                      </ConfirmationButton>
                      {chat.archivedAt ? null : (
                        <IconButton
                          data-element-id="chat-item-favorite-button"
                          aria-label={
                            chat.favoritedAt
                              ? i18n._({
                                  id: "MlM6IH" /* Unfavorite Chat */,
                                })
                              : i18n._({
                                  id: "Uh3UT-" /* Favorite Chat */,
                                })
                          }
                          data-tooltip-id="global"
                          data-tooltip-content={
                            chat.favoritedAt
                              ? i18n._({
                                  id: "MlM6IH" /* Unfavorite Chat */,
                                })
                              : i18n._({
                                  id: "Uh3UT-" /* Favorite Chat */,
                                })
                          }
                          onClick={handleGlobal}
                          rounded="md"
                          layout="rowCenter"
                          padding="icon"
                          box="square"
                          cursor="default"
                          className={joinClassNames(
                            "hover:bg-white/20 flex-shrink-0",
                            resolvedSidebarTheme === "always-dark"
                              ? "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400"
                              : "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/15 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-50",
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
                        </IconButton>
                      )}
                      <MenuButton
                        data-element-id="chat-item-menu-button"
                        aria-label={i18n._({
                          id: "t-yDOf" /* Chat settings */,
                        })}
                        className={joinClassNames(
                          resolvedSidebarTheme === "always-dark"
                            ? "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400"
                            : "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/15 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-50",
                          "pointer-fine:opacity-0 pointer-fine:w-0 flex items-center justify-center aspect-square p-1 rounded-md cursor-default transition-all pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto",
                        )}
                      >
                        <MoreVerticalIcon className="w-5 h-5 md:w-4 md:h-4" />
                      </MenuButton>
                      <Transition
                        as={Fragment}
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
                              <Button
                                data-element-id="chat-item-unarchive-menu-item"
                                menuFocus
                                rounded="md"
                                layout="row"
                                fullWidth
                                scale="sm"
                                padding="slim"
                                cursor="default"
                                wrap="nowrap"
                                noShrink
                                className={joinClassNames(
                                  "group space-x-2 text-slate-900 dark:text-white",
                                )}
                                onClick={() => onUnarchive(chat.id)}
                                aria-label={i18n._({
                                  id: "rOtf7B" /* Unarchive Chat */,
                                })}
                              >
                                <ArchiveBoxIcon className="w-4 h-4" />
                                <span>
                                  <Trans id="5JOLV9" /* Unarchive */ />
                                </span>
                              </Button>
                            </MenuItem>
                          ) : (
                            <>
                              <MenuItem>
                                <Button
                                  data-element-id="edit-title-button"
                                  onClick={updateFlag}
                                  menuFocus
                                  rounded="md"
                                  layout="row"
                                  fullWidth
                                  scale="sm"
                                  padding="slim"
                                  cursor="default"
                                  wrap="nowrap"
                                  noShrink
                                  className={joinClassNames(
                                    "text-slate-900 dark:text-white group space-x-2",
                                  )}
                                >
                                  <EditPencilIcon className="w-4 h-4" />
                                  <span>
                                    <Trans id="8V61zL" /* Edit Title */ />
                                  </span>
                                </Button>
                              </MenuItem>
                              <MenuItem>
                                <Button
                                  data-element-id="chat-item-tags-menu-item"
                                  onClick={() => onOpenTagsPopup?.(chat)}
                                  menuFocus
                                  rounded="md"
                                  layout="row"
                                  fullWidth
                                  scale="sm"
                                  padding="slim"
                                  cursor="default"
                                  wrap="nowrap"
                                  noShrink
                                  className={joinClassNames(
                                    "text-slate-900 dark:text-white group space-x-2",
                                  )}
                                >
                                  <TagIcon className="w-4 h-4" />
                                  <span>
                                    {chat.tags?.length ? (
                                      <Trans id="ZRx6Ce" /* Update Tags */ />
                                    ) : (
                                      <Trans id="IKoyMv" /* Add Tags */ />
                                    )}
                                  </span>
                                </Button>
                              </MenuItem>
                              <MenuItem>
                                <Button
                                  data-element-id="move-to-folder-button"
                                  menuFocus
                                  rounded="md"
                                  layout="row"
                                  fullWidth
                                  scale="sm"
                                  padding="slim"
                                  cursor="default"
                                  wrap="nowrap"
                                  noShrink
                                  className={joinClassNames(
                                    "group space-x-2 text-slate-900 dark:text-white",
                                  )}
                                  onClick={() => {
                                    onMoveToFolder?.(chat);
                                  }}
                                >
                                  <FolderMoveIcon className="w-4 h-4" />
                                  <span>
                                    <Trans id="_DMBqC" /* Move To Folder */ />
                                  </span>
                                </Button>
                              </MenuItem>
                              <MenuItem>
                                <Button
                                  data-element-id="duplicate-chat-button"
                                  onClick={() => onDuplicate(chat.id)}
                                  menuFocus
                                  rounded="md"
                                  layout="row"
                                  fullWidth
                                  scale="sm"
                                  padding="slim"
                                  cursor="default"
                                  wrap="nowrap"
                                  noShrink
                                  className={joinClassNames(
                                    "group space-x-2 text-slate-900 dark:text-white",
                                  )}
                                >
                                  <OverlappingSquaresIcon className="w-4 h-4" />
                                  <span>
                                    <Trans id="euc6Ns" /* Duplicate */ />
                                  </span>
                                </Button>
                              </MenuItem>
                              <MenuItem>
                                <Button
                                  data-element-id="archive-chat-button"
                                  menuFocus
                                  rounded="md"
                                  layout="row"
                                  fullWidth
                                  scale="sm"
                                  padding="slim"
                                  cursor="default"
                                  wrap="nowrap"
                                  noShrink
                                  className={joinClassNames(
                                    "group space-x-2 text-slate-900 dark:text-white",
                                  )}
                                  onClick={() => onArchive(chat.id)}
                                >
                                  <ArchiveDownloadIcon className="w-4 h-4" />
                                  <span>
                                    <Trans id="B495Gs" /* Archive */ />
                                  </span>
                                </Button>
                              </MenuItem>
                            </>
                          )}
                          <MenuItem>
                            <Button
                              data-element-id="export-chat-button"
                              menuFocus
                              rounded="md"
                              layout="row"
                              fullWidth
                              scale="sm"
                              padding="slim"
                              cursor="default"
                              wrap="nowrap"
                              noShrink
                              className={joinClassNames(
                                "group space-x-2 text-slate-900 dark:text-white",
                              )}
                              onClick={() => onExport(chat.id)}
                            >
                              <DocumentExportIcon className="w-4 h-4" />
                              <span>
                                <Trans id="GS-Mus" /* Export */ />
                              </span>
                            </Button>
                          </MenuItem>
                          {showShareMenu ? (
                            <MenuItem>
                              <Button
                                data-element-id="share-chat-button"
                                menuFocus
                                rounded="md"
                                layout="row"
                                fullWidth
                                scale="sm"
                                padding="slim"
                                cursor="default"
                                wrap="nowrap"
                                noShrink
                                className={joinClassNames(
                                  "group space-x-2 text-slate-900 dark:text-white",
                                )}
                                onClick={() => onOpenShareChatPopup(chat.id)}
                              >
                                <ShareIcon className="w-4 h-4" />
                                <span>
                                  <Trans id="Z8lGw6" /* Share */ />
                                </span>
                              </Button>
                            </MenuItem>
                          ) : null}
                        </MenuItems>
                      </Transition>
                    </CenteredRow>
                  )}
                </Menu>
              </div>
            )}
          </Row>
        </CenteredRow>
        {thin ? null : (
          <SplitRow gapX="1.5">
            {chat.tags?.length ? (
              <Stack grow fullWidth minZero className="h-5">
                <Row
                  data-element-id="chat-item-tags-list"
                  style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                  }}
                  textSize="xs"
                  className="text-gray-400"
                  weight="normal"
                  spaceX="1"
                  overflow="xAuto"
                >
                  {chat.tags.map((tag, index) => (
                    <Fragment key={tag.id}>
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
                    </Fragment>
                  ))}
                </Row>
              </Stack>
            ) : null}
            <SplitRow
              minZero
              textSize="xs"
              weight="normal"
              gapX="0.5"
              className={joinClassNames(
                resolvedSidebarTheme === "always-dark"
                  ? "text-white/70"
                  : "text-slate-900/70 dark:text-white/70",
              )}
            >
              {chat.tags?.length ? null : (
                <div className="truncate [unicode-bidi:plaintext]">
                  {highlightedPreview || chat?.preview?.substring?.(0, 100) || (
                    <i>
                      <Trans id="LU6cPE" /* No messages */ />
                    </i>
                  )}
                </div>
              )}
              {chat?.lastMessageCreatedAt && (
                <InlineRow className="gap-x-0.5 justify-end">
                  <Text scale="xs" className="leading-4">
                    •
                  </Text>
                  <span>
                    {DateTimeFormatting(new Date(chat.lastMessageCreatedAt), {
                      format: "short",
                    })}
                  </span>
                </InlineRow>
              )}
            </SplitRow>
          </SplitRow>
        )}
      </Column>
    </Row>
  );
}
