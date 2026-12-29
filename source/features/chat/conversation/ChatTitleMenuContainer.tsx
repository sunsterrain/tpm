import { Text } from "../../../shared/ui/Text.tsx";
import { TrashIcon } from "../../../shared/icons/TrashIcon.tsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.tsx";
import { DocumentExportIcon } from "../../../shared/icons/DocumentExportIcon.tsx";
import { ShareNodesIcon } from "../../../shared/icons/ShareNodesIcon.tsx";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { DividerBlock } from "../../../shared/ui/common/DividerBlock.tsx";
import { Dropdown } from "../../../shared/ui/Dropdown.tsx";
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
    <Dropdown data-element-id="chat-title-menu-container" position="relative">
      <HeaderMenuTrigger data-element-id="chat-title-menu-button" variant="toolbarLight">
        <ChatTitleText>
          {chatTitle || (
            <Text as="i" tone="captionGray">
              <Trans id="hIQkLb" /* New chat */ />
            </Text>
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
              icon={<EditPencilIcon size="18px" />}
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
                icon={<ShareNodesIcon size="18px" />}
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
              icon={<DocumentExportIcon size="18px" />}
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
              icon={<TrashIcon size="18px" />}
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
