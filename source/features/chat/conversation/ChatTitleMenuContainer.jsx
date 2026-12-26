import { TrashIcon } from "../../../shared/icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.jsx";
import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.jsx";
import { DocumentExportIcon } from "../../../shared/icons/DocumentExportIcon.jsx";
import { ShareNodesIcon } from "../../../shared/icons/ShareNodesIcon.jsx";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { DividerBlock } from "../../../shared/ui/common/DividerBlock.jsx";
import { Dropdown } from "../../../shared/ui/Dropdown.jsx";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { ChatHeaderMenuPanel } from "../ui/ChatHeaderMenuPanel.jsx";
import { ChatTitleMenuItem } from "../ui/ChatTitleMenuItem.jsx";
import { ChatTitleText } from "../ui/ChatTitleText.jsx";
import { HeaderMenuTrigger } from "../../../shared/ui/buttons/HeaderMenuTrigger.jsx";
import { MutedChevronDown } from "../../../shared/ui/icons/MutedChevronDown.jsx";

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
      <HeaderMenuTrigger data-element-id="chat-title-menu-button" variant="toolbarLight">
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
              icon={<EditPencilIcon className="w-[18px] h-[18px]" />}
              data-element-id="chat-title-edit-menu-item"
              onClick={() => {
                onEditChatTitle?.();
              }}
            >
              <Trans id="ZBdbv9" /* Edit title */ />
            </ChatTitleMenuItem>
          </MenuItem>
          {isChatFeatureEnabled("actionButtons.share", chatFeatures) ? (
            <MenuItem>
              <ChatTitleMenuItem
                icon={<ShareNodesIcon className="w-[18px] h-[18px]" />}
                data-element-id="chat-title-share-menu-item"
                onClick={() => {
                  onShareChat?.();
                }}
              >
                <Trans id="Z8lGw6" /* Share */ />
              </ChatTitleMenuItem>
            </MenuItem>
          ) : null}
          <MenuItem>
            <ChatTitleMenuItem
              icon={<DocumentExportIcon className="w-[18px] h-[18px]" />}
              data-element-id="chat-title-export-menu-item"
              onClick={() => {
                onExportChat?.();
              }}
            >
              <Trans id="GS-Mus" /* Export */ />
            </ChatTitleMenuItem>
          </MenuItem>
          <DividerBlock />
          <MenuItem as="div">
            <ConfirmationButton
              icon={<TrashIcon className="w-[18px] h-[18px]" />}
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
              <Trans id="cnGeoo" /* Delete */ />
            </ConfirmationButton>
          </MenuItem>
        </ChatHeaderMenuPanel>
      </PopTransition>
    </Dropdown>
  );
}
