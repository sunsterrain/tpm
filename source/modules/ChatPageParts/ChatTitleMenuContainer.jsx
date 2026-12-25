import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { DocumentExportIcon } from "../ChatPage.jsx";
import { ShareIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { MenuItemButton } from "../components/ui/MenuItemButton.jsx";
import { DividerBlock } from "../components/common/DividerBlock.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
import { PopTransition } from "../components/ui/PopTransition.jsx";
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
      <MenuTrigger
        data-element-id="chat-title-menu-button"
        variant="toolbarLight"
        layout="inlineCenter"
        mutedWhenDisabled
        slateOutline
        rounded="lg"
        transition="colors"
        padding="iconMd"
        cursor="default"
        outlineOffset
        gapX="1.5"
      >
        <Text
          tone="strong"
          scale="sm"
          truncate
          className="max-w-[200px] [unicode-bidi:plaintext]"
        >
          {chatTitle || (
            <i className="text-gray-500">
              <Trans id="hIQkLb" /* New chat */ />
            </i>
          )}
        </Text>
        <ChevronDownIcon
          className="dark:text-slate-400 text-slate-500 h-4 w-4 flex-shrink-0"
          aria-hidden="true"
        />
      </MenuTrigger>
      <PopTransition>
        <MenuPanel
          data-element-id="chat-title-menu"
          anchor="bottom start"
          surface="popup"
          layout="columnCenter"
          placement="below"
          rounded="xl"
          padding="2"
          anchorGap="1"
          offset="1"
          layer="50"
          width="52"
          flushSides
        >
          <MenuItem>
            <MenuItemButton
              data-element-id="chat-title-edit-menu-item"
              onClick={() => {
                onEditChatTitle?.();
              }}
              mutedWhenDisabled
              slateOutline
              menuFocus
              rounded="lg"
              weight="normal"
              layout="row"
              scale="sm"
              padding="slim"
              align="start"
              cursor="pointer"
              truncate
              antialiased
              outlineOffset
              grow
              gapX="2"
            >
              <EditPencilIcon className="w-[18px] h-[18px]" />
              <span>
                <Trans id="ZBdbv9" /* Edit title */ />
              </span>
            </MenuItemButton>
          </MenuItem>
          {isChatFeatureEnabled("actionButtons.share", chatFeatures) ? (
            <MenuItem>
              <MenuItemButton
                data-element-id="chat-title-share-menu-item"
                onClick={() => {
                  onShareChat?.();
                }}
                mutedWhenDisabled
                slateOutline
                menuFocus
                rounded="lg"
                weight="normal"
                layout="row"
                scale="sm"
                padding="slim"
                align="start"
                cursor="pointer"
                truncate
                antialiased
                outlineOffset
                grow
                gapX="2"
              >
                <ShareIcon className="w-[18px] h-[18px]" />
                <span>
                  <Trans id="Z8lGw6" /* Share */ />
                </span>
              </MenuItemButton>
            </MenuItem>
          ) : null}
          <MenuItem>
            <MenuItemButton
              data-element-id="chat-title-export-menu-item"
              onClick={() => {
                onExportChat?.();
              }}
              mutedWhenDisabled
              slateOutline
              menuFocus
              rounded="lg"
              weight="normal"
              layout="row"
              scale="sm"
              padding="slim"
              align="start"
              cursor="pointer"
              truncate
              antialiased
              outlineOffset
              grow
              gapX="2"
            >
              <DocumentExportIcon className="w-[18px] h-[18px]" />
              <span>
                <Trans id="GS-Mus" /* Export */ />
              </span>
            </MenuItemButton>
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
        </MenuPanel>
      </PopTransition>
    </Dropdown>
  );
}
