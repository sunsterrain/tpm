import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { DocumentExportIcon } from "../ChatPage.jsx";
import { ShareIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import { Trans } from "@lingui/react";
import * as React from "react";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
export function ChatTitleMenuContainerView({
  chatTitle,
  onEditChatTitle,
  onDeleteChat,
  onShareChat,
  onExportChat,
}) {
  let chatRuntimeContext = useChatRuntimeContext(),
    chatFeatures = chatRuntimeContext.serverHostConfig?.chatFeatures;
  return (
    <Menu
      as="div"
      data-element-id="chat-title-menu-container"
      className="relative"
    >
      <MenuButton
        data-element-id="chat-title-menu-button"
        className="dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/10 active:bg-slate-900/15 dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 gap-x-1.5 cursor-default inline-flex items-center justify-center p-2 rounded-lg transition-colors"
      >
        <Text
          as="span"
          tone="strong"
          scale="sm"
          truncate
          className="max-w-[200px] [unicode-bidi:plaintext]"
        >
          {chatTitle || (
            <i className="text-gray-500">
              <Trans id="hIQkLb" />
            </i>
          )}
        </Text>
        <ChevronDownIcon
          className="dark:text-slate-400 text-slate-500 h-4 w-4 flex-shrink-0"
          aria-hidden="true"
        />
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
          data-element-id="chat-title-menu"
          anchor="bottom start"
          className="flex flex-col justify-center w-52 mt-1 z-50 mx-0 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:1px] dark:bg-[--main-dark-popup-color] absolute top-full rounded-xl bg-white shadow-lg focus:outline-none"
        >
          <MenuItem>
            <Button
              data-element-id="chat-title-edit-menu-item"
              onClick={() => {
                onEditChatTitle?.();
              }}
              variant="menu"
              mutedWhenDisabled
              slateOutline
              menuFocus
              rounded="lg"
              weight="normal"
              layout="row"
              fullWidth
              scale="sm"
              padding="slim"
              align="start"
              cursor="pointer"
              truncate
              antialiased
              outlineOffset
              grow
              className="gap-x-2"
            >
              <EditPencilIcon className="w-[18px] h-[18px]" />
              <span>
                <Trans id="ZBdbv9" />
              </span>
            </Button>
          </MenuItem>
          {isChatFeatureEnabled("actionButtons.share", chatFeatures) ? (
            <MenuItem>
              <Button
                data-element-id="chat-title-share-menu-item"
                onClick={() => {
                  onShareChat?.();
                }}
                variant="menu"
                mutedWhenDisabled
                slateOutline
                menuFocus
                rounded="lg"
                weight="normal"
                layout="row"
                fullWidth
                scale="sm"
                padding="slim"
                align="start"
                cursor="pointer"
                truncate
                antialiased
                outlineOffset
                grow
                className="gap-x-2"
              >
                <ShareIcon className="w-[18px] h-[18px]" />
                <span>
                  <Trans id="Z8lGw6" />
                </span>
              </Button>
            </MenuItem>
          ) : null}
          <MenuItem>
            <Button
              data-element-id="chat-title-export-menu-item"
              onClick={() => {
                onExportChat?.();
              }}
              variant="menu"
              mutedWhenDisabled
              slateOutline
              menuFocus
              rounded="lg"
              weight="normal"
              layout="row"
              fullWidth
              scale="sm"
              padding="slim"
              align="start"
              cursor="pointer"
              truncate
              antialiased
              outlineOffset
              grow
              className="gap-x-2"
            >
              <DocumentExportIcon className="w-[18px] h-[18px]" />
              <span>
                <Trans id="GS-Mus" />
              </span>
            </Button>
          </MenuItem>
          <div className="my-2 border-t border-slate-200 dark:border-slate-700" />
          <MenuItem as="div">
            <ConfirmationButton
              data-element-id="chat-title-delete-menu-item"
              onConfirmed={(event) => {
                onDeleteChat?.();
              }}
              className="text-red-600 dark:text-red-400 text-start flex-1 text-sm font-normal antialiased data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full cursor-pointer rounded-lg hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 px-2 py-2 flex items-center gap-x-2 truncate"
              confirmText={() => (
                <span>
                  <Trans id="Aqw8Kb" />
                </span>
              )}
            >
              <TrashIcon className="w-[18px] h-[18px]" />
              <span>
                <Trans id="cnGeoo" />
              </span>
            </ConfirmationButton>
          </MenuItem>
        </MenuItems>
      </Transition>
    </Menu>
  );
}
