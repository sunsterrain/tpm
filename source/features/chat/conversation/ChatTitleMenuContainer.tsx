import { TrashIcon } from "../../../shared/icons/TrashIcon.tsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.tsx";
import { DocumentExportIcon } from "../../../shared/icons/DocumentExportIcon.tsx";
import { ShareNodesIcon } from "../../../shared/icons/ShareNodesIcon.tsx";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import { Menu, MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { DividerBlock } from "../../../shared/ui/common/DividerBlock.tsx";
import { PopTransition } from "../../../shared/ui/PopTransition.tsx";
import { ChatHeaderMenuPanel } from "../ui/ChatHeaderMenuPanel.tsx";
import { ChatTitleMenuItem } from "../ui/ChatTitleMenuItem.tsx";
import { ChatTitleText } from "../ui/ChatTitleText.tsx";
import { HeaderMenuTrigger } from "../../../shared/ui/buttons/HeaderMenuTrigger.tsx";
import { MutedChevronDown } from "../../../shared/ui/icons/MutedChevronDown.tsx";

interface ChatTitleMenuContainerProps {
  chatTitle: boolean;
  onEditChatTitle: () => void;
  onDeleteChat: () => void;
  onShareChat: () => void;
  onExportChat: () => void;
}

export function ChatTitleMenuContainer({
  chatTitle,
  onEditChatTitle,
  onDeleteChat,
  onShareChat,
  onExportChat,
}: ChatTitleMenuContainerProps) {
  const chatRuntimeContext = useChatRuntimeContext();
  const chatFeatures = chatRuntimeContext.serverHostConfig?.chatFeatures;
  return (
    <Menu as="div" data-element-id="chat-title-menu-container" className="relative">
      <HeaderMenuTrigger data-element-id="chat-title-menu-button" variant="toolbarLight">
        <ChatTitleText>
          {chatTitle || (
            <i className="text-gray-500">
              <Trans id="New chat" />
            </i>
          )}
        </ChatTitleText>
        <MutedChevronDown aria-hidden="true" />
      </HeaderMenuTrigger>
      <PopTransition>
        <ChatHeaderMenuPanel
          data-element-id="chat-title-menu"
          anchor="bottom start"
          className="mt-1 w-52"
        >
          <MenuItem>
            <ChatTitleMenuItem
              icon={<EditPencilIcon className="w-[18px] h-[18px]" />}
              data-element-id="chat-title-edit-menu-item"
              onClick={() => {
                onEditChatTitle?.();
              }}
            >
              <Trans id="Edit title" />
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
                <Trans id="Share" />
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
              <Trans id="Export" />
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
              className="dark:disabled:text-neutral-500 disabled:text-neutral-400 data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 flex items-center px-2 py-2 focus-visible:outline-slate-500 rounded-lg font-normal w-full text-sm text-start cursor-pointer truncate antialiased focus-visible:outline-offset-2 flex-1 gap-x-2"
              confirmText={() => (
                <span>
                  <Trans id="Sure?" />
                </span>
              )}
            >
              <Trans id="Delete" />
            </ConfirmationButton>
          </MenuItem>
        </ChatHeaderMenuPanel>
      </PopTransition>
    </Menu>
  );
}
