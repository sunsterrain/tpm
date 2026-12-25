import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";

import { DocumentExportIcon } from "../ChatPage.jsx";
import { ShareIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";

import { DividerBlock } from "../components/common/DividerBlock.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";

import { PopTransition } from "../components/ui/PopTransition.jsx";
import { ChatHeaderMenuPanel } from "../components/menus/ChatHeaderMenuPanel.jsx";
import { ChatTitleMenuItem } from "../components/buttons/ChatTitleMenuItem.jsx";
import { ChatTitleText } from "../components/text/ChatTitleText.jsx";
import { HeaderMenuTrigger } from "../components/buttons/HeaderMenuTrigger.jsx";
import { MutedChevronDown } from "../components/icons/MutedChevronDown.jsx";
export function ChatTitleMenuContainer({
  chatTitle,
  onEditChatTitle,
  onDeleteChat,
  onShareChat,
  onExportChat,
}) {
  const chatRuntimeContext = useChatRuntimeContext();
  const chatFeatures = chatRuntimeContext.serverHostConfig?.chatFeatures;
  return (
    <Dropdown data-element-id="chat-title-menu-container" position="relative">
      <HeaderMenuTrigger
        data-element-id="chat-title-menu-button"
        variant="toolbarLight"
      >
        <ChatTitleText>
          {chatTitle || (
            <i className="text-gray-500">
              <Trans id="hIQkLb" /* New chat */ />
            </i>
          )}
        </ChatTitleText>
        <MutedChevronDown aria-hidden="true" />
      </HeaderMenuTrigger>
      <PopTransition>
        <ChatHeaderMenuPanel
          data-element-id="chat-title-menu"
          anchor="bottom start"
          offset="1"
          width="52"
        >
          <MenuItem>
            <ChatTitleMenuItem
              data-element-id="chat-title-edit-menu-item"
              onClick={() => {
                onEditChatTitle?.();
              }}
            >
              <EditPencilIcon className="w-[18px] h-[18px]" />
              <span>
                <Trans id="ZBdbv9" /* Edit title */ />
              </span>
            </ChatTitleMenuItem>
          </MenuItem>
          {isChatFeatureEnabled("actionButtons.share", chatFeatures) ? (
            <MenuItem>
              <ChatTitleMenuItem
                data-element-id="chat-title-share-menu-item"
                onClick={() => {
                  onShareChat?.();
                }}
              >
                <ShareIcon className="w-[18px] h-[18px]" />
                <span>
                  <Trans id="Z8lGw6" /* Share */ />
                </span>
              </ChatTitleMenuItem>
            </MenuItem>
          ) : null}
          <MenuItem>
            <ChatTitleMenuItem
              data-element-id="chat-title-export-menu-item"
              onClick={() => {
                onExportChat?.();
              }}
            >
              <DocumentExportIcon className="w-[18px] h-[18px]" />
              <span>
                <Trans id="GS-Mus" /* Export */ />
              </span>
            </ChatTitleMenuItem>
          </MenuItem>
          <DividerBlock />
          <MenuItem as="div">
            <ConfirmationButton
              data-element-id="chat-title-delete-menu-item"
              onConfirmed={(event) => {
                onDeleteChat?.();
              }}
              variant="menuDanger"
              mutedWhenDisabled
              menuFocus
              layout="row"
              padding="slim"
              slateOutline
              rounded="lg"
              weight="normal"
              fullWidth
              scale="sm"
              align="start"
              cursor="pointer"
              truncate
              antialiased
              outlineOffset
              grow
              gapX="2"
              confirmText={() => (
                <span>
                  <Trans id="Aqw8Kb" /* Sure? */ />
                </span>
              )}
            >
              <TrashIcon className="w-[18px] h-[18px]" />
              <span>
                <Trans id="cnGeoo" /* Delete */ />
              </span>
            </ConfirmationButton>
          </MenuItem>
        </ChatHeaderMenuPanel>
      </PopTransition>
    </Dropdown>
  );
}
