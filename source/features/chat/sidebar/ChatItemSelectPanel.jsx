import { OverlappingSquaresIcon } from "../../../shared/icons/OverlappingSquaresIcon.jsx";
import { TagIcon } from "../../../shared/icons/TagIcon.jsx";
import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.jsx";
import { ArchiveBoxIcon } from "../../../shared/icons/ArchiveBoxIcon.jsx";
import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.jsx";
import { StarOutlineIcon } from "../../../shared/icons/StarOutlineIcon.jsx";
import { TrashIcon } from "../../../shared/icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.jsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.jsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { FolderMoveIcon } from "./FolderMoveIcon.jsx";
import { DocumentExportIcon } from "../../../shared/icons/DocumentExportIcon.jsx";
import { DateTimeFormatting } from "../../../i18n/DateTimeFormatting.js";
import { ShareIcon } from "../../../shared/icons/ClockSearchAndUtilityIcons.jsx";
import { ArchiveDownloadIcon } from "../../agents/SkillInstallationDialog.jsx";
import { SidebarThemedIconButton } from "../../../shared/ui/SidebarIconButton.jsx";
import { SmallWarningTriangleIcon } from "../../account/AccountIconsAndCards.jsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { nameToHexColor } from "../../../shared/utils/colors.js";
import { i18n } from "@lingui/core";
import { Menu, MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { Fragment } from "react";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { CheckboxField } from "../../../shared/ui/fields/CheckboxField.jsx";
import { ConversationMenuButton } from "../../../shared/ui/buttons/ConversationMenuButton.jsx";
import { FolderMenuPanel } from "../../../shared/ui/menus/FolderMenuPanel.jsx";
import { FolderMenuTrigger } from "../../../shared/ui/buttons/FolderMenuTrigger.jsx";
import { InlineTitleTextArea } from "../../../shared/ui/fields/InlineTitleTextArea.jsx";
import {
  ChatItemFavoriteButton,
  ChatItemTagButton,
  ChatItemTagsList,
  ChatItemTitleArea,
  NewChatColumn,
  NewChatSection,
  NoMessagesRow,
  SelectedSelectedCustomChatItem,
  StarredChatIcon,
} from "./ChatItemSelectPanelElements.jsx";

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
    <SelectedSelectedCustomChatItem
      data-element-id={`${selected ? "selected" : "custom"}-chat-item`}
      data-element-key={chat.id}
      onClick={() => {
        if (!isRenaming) {
          onSelect?.(chat);
        }
      }}
      rounded={thin ? "lg" : "xl"}
      className={joinClassNames(
        resolvedSidebarTheme === "always-dark"
          ? selected
            ? "bg-white/20 text-white"
            : "text-white pointer-fine:hover:bg-white/10 sm:active:bg-white/20"
          : selected
            ? "bg-slate-900/15 text-slate-900 dark:bg-white/20 dark:text-white"
            : "pointer-fine:hover:bg-slate-900/10 sm:active:bg-slate-900/15 dark:text-white pointer-fine:dark:hover:bg-white/10 sm:dark:active:bg-white/20",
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
        <CenteredRow shrinkNone box={thin ? "4" : "9"}>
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
              <CheckboxField
                data-element-id="chat-item-select-checkbox"
                type="checkbox"
                checked={checked}
                onChange={() => {}}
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
      <NewChatColumn>
        <CenteredRow gap="2.5">
          {isRenaming ? (
            <InlineTitleTextArea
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
                "px-0.5 py-px ring-2 ring-blue-600 focus:ring-2",
                resolvedSidebarTheme === "always-dark"
                  ? "text-white bg-gray-900"
                  : "selection:bg-blue-300 dark:selection:bg-blue-800 text-slate-900 bg-white dark:text-white dark:bg-gray-900",
              )}
            />
          ) : (
            <NewChatSection
              weight={selected ? "semibold" : "normal"}
              italic={!chat.title}
            >
              {highlightedTitle ||
                chatTitle ||
                i18n._({
                  id: "q2-WzE" /* New Chat */,
                })}
            </NewChatSection>
          )}
          {syncFailureReason ? (
            <Text
              shrinkNone
              tone="error"
              role="img"
              aria-label={getSyncFailureLabel()}
              data-tooltip-id="global"
              data-tooltip-content={getSyncFailureLabel()}
            >
              <SmallWarningTriangleIcon className="w-4 h-4" />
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
                        revealOnHover
                        layout="rowCenter"
                        rounded="md"
                        transition="all"
                        scale="sm"
                        padding="icon"
                        cursor="default"
                        leading="none"
                        variant={
                          resolvedSidebarTheme === "always-dark"
                            ? "sidebarDark"
                            : "sidebar"
                        }
                        mutedText={
                          resolvedSidebarTheme === "always-dark"
                            ? "light"
                            : "sidebar"
                        }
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
                        <ChatItemFavoriteButton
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
                          variant={
                            resolvedSidebarTheme === "always-dark"
                              ? "sidebarDark"
                              : "sidebar"
                          }
                          mutedText={
                            resolvedSidebarTheme === "always-dark"
                              ? "light"
                              : "sidebar"
                          }
                          revealOnHover={!chat.favoritedAt}
                        >
                          {chat.favoritedAt ? (
                            <StarredChatIcon />
                          ) : (
                            <StarOutlineIcon className="w-5 h-5 md:w-4 md:h-4" />
                          )}
                        </ChatItemFavoriteButton>
                      )}
                      <FolderMenuTrigger
                        data-element-id="chat-item-menu-button"
                        aria-label={i18n._({
                          id: "t-yDOf" /* Chat settings */,
                        })}
                        revealOnHover
                        variant={
                          resolvedSidebarTheme === "always-dark"
                            ? "sidebarDark"
                            : "sidebar"
                        }
                        mutedText={
                          resolvedSidebarTheme === "always-dark"
                            ? "light"
                            : "sidebar"
                        }
                      >
                        <MoreVerticalIcon className="w-5 h-5 md:w-4 md:h-4" />
                      </FolderMenuTrigger>
                      <PopTransition>
                        <FolderMenuPanel
                          data-element-id="chat-item-menu"
                          modal={false}
                          anchor="bottom end"
                          className="ring-opacity-5"
                        >
                          {chat.archivedAt ? (
                            <MenuItem>
                              <ConversationMenuButton
                                data-element-id="chat-item-unarchive-menu-item"
                                onClick={() => onUnarchive(chat.id)}
                                aria-label={i18n._({
                                  id: "rOtf7B" /* Unarchive Chat */,
                                })}
                              >
                                <ArchiveBoxIcon className="w-4 h-4" />
                                <span>
                                  <Trans id="5JOLV9" /* Unarchive */ />
                                </span>
                              </ConversationMenuButton>
                            </MenuItem>
                          ) : (
                            <>
                              <MenuItem>
                                <ConversationMenuButton
                                  data-element-id="edit-title-button"
                                  onClick={updateFlag}
                                >
                                  <EditPencilIcon className="w-4 h-4" />
                                  <span>
                                    <Trans id="8V61zL" /* Edit Title */ />
                                  </span>
                                </ConversationMenuButton>
                              </MenuItem>
                              <MenuItem>
                                <ConversationMenuButton
                                  data-element-id="chat-item-tags-menu-item"
                                  onClick={() => onOpenTagsPopup?.(chat)}
                                >
                                  <TagIcon className="w-4 h-4" />
                                  <span>
                                    {chat.tags?.length ? (
                                      <Trans id="ZRx6Ce" /* Update Tags */ />
                                    ) : (
                                      <Trans id="IKoyMv" /* Add Tags */ />
                                    )}
                                  </span>
                                </ConversationMenuButton>
                              </MenuItem>
                              <MenuItem>
                                <ConversationMenuButton
                                  data-element-id="move-to-folder-button"
                                  onClick={() => {
                                    onMoveToFolder?.(chat);
                                  }}
                                >
                                  <FolderMoveIcon className="w-4 h-4" />
                                  <span>
                                    <Trans id="_DMBqC" /* Move To Folder */ />
                                  </span>
                                </ConversationMenuButton>
                              </MenuItem>
                              <MenuItem>
                                <ConversationMenuButton
                                  data-element-id="duplicate-chat-button"
                                  onClick={() => onDuplicate(chat.id)}
                                >
                                  <OverlappingSquaresIcon className="w-4 h-4" />
                                  <span>
                                    <Trans id="euc6Ns" /* Duplicate */ />
                                  </span>
                                </ConversationMenuButton>
                              </MenuItem>
                              <MenuItem>
                                <ConversationMenuButton
                                  data-element-id="archive-chat-button"
                                  onClick={() => onArchive(chat.id)}
                                >
                                  <ArchiveDownloadIcon className="w-4 h-4" />
                                  <span>
                                    <Trans id="B495Gs" /* Archive */ />
                                  </span>
                                </ConversationMenuButton>
                              </MenuItem>
                            </>
                          )}
                          <MenuItem>
                            <ConversationMenuButton
                              data-element-id="export-chat-button"
                              onClick={() => onExport(chat.id)}
                            >
                              <DocumentExportIcon className="w-4 h-4" />
                              <span>
                                <Trans id="GS-Mus" /* Export */ />
                              </span>
                            </ConversationMenuButton>
                          </MenuItem>
                          {showShareMenu ? (
                            <MenuItem>
                              <ConversationMenuButton
                                data-element-id="share-chat-button"
                                onClick={() => onOpenShareChatPopup(chat.id)}
                              >
                                <ShareIcon className="w-4 h-4" />
                                <span>
                                  <Trans id="Z8lGw6" /* Share */ />
                                </span>
                              </ConversationMenuButton>
                            </MenuItem>
                          ) : null}
                        </FolderMenuPanel>
                      </PopTransition>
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
              <ChatItemTitleArea>
                <ChatItemTagsList
                  data-element-id="chat-item-tags-list"
                  style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                  }}
                >
                  {chat.tags.map((tag, index) => (
                    <Fragment key={tag.id}>
                      <ChatItemTagButton
                        data-element-id="chat-item-tag-button"
                        data-element-key={tag.id}
                        onClick={(event) => {
                          event.stopPropagation();
                          onSelectTag(tag);
                        }}
                        style={{
                          backgroundColor: nameToHexColor(tag.name),
                        }}
                      >
                        {tag.name}
                      </ChatItemTagButton>
                    </Fragment>
                  ))}
                </ChatItemTagsList>
              </ChatItemTitleArea>
            ) : null}
            <NoMessagesRow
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
                <InlineRow justify="end" className="gap-x-0.5">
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
            </NoMessagesRow>
          </SplitRow>
        )}
      </NewChatColumn>
    </SelectedSelectedCustomChatItem>
  );
}
