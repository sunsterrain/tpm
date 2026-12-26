import { tooltip } from "../../../../shared/ui/tooltip.ts";
import { ResponseTimestampDetails } from "./ResponseTimestampDetails.jsx";
import { ResponseMoreMenuItems } from "./ResponseMoreMenuItems.jsx";
import { OverlappingSquaresIcon } from "../../../../shared/icons/OverlappingSquaresIcon.jsx";
import { EditPencilIcon } from "../../../../shared/icons/EditPencilIcon.jsx";

import { Menu } from "@headlessui/react";

import { isChatFeatureEnabled } from "../../chatFeatures.ts";

import { Trans } from "@lingui/react";
import { RefreshIcon } from "../../../../shared/icons/RefreshIcon.jsx";

import { MenuDotsIcon } from "../../../../shared/ui/icons/MenuDotsIcon.jsx";
import {
  CopyMessage,
  EditMessage,
  MoreActionsMenu,
  RegenerateMessage,
  TimestampRow,
} from "./ResponseTimestampMenuElements.jsx";

export function ResponseTimestampMenu({
  _,
  showTimestamp,
  message,
  createdAtLabel,
  timestampText,
  pinMessageToUrl,
  chatFeatures,
  showRegenerate,
  onlyShowActions,
  onRegenerateMessage,
  showEdit,
  editDisabled,
  onEditMessage,
  index,
  showCopy,
  isCopied,
  textContent,
  setIsCopied,
  moreMenuItems,
  inlineStartPlace,
}) {
  return (
    <Menu as="div">
      {({ open, close }) => (
        <TimestampRow
          role="group"
          aria-label={_({
            id: "-nYs0G" /* Message actions */,
          })}
          rounded="9px"
          shadow="base"
          bottom="-6"
          open={open}
        >
          {showTimestamp && (message.createdAt || message.updatedAt) && (
            <ResponseTimestampDetails
              message={message}
              createdAtLabel={createdAtLabel}
              editedAt={timestampText}
              pinMessageToUrl={pinMessageToUrl}
            />
          )}
          {isChatFeatureEnabled("actionButtons.regenerate", chatFeatures) &&
          showRegenerate &&
          onlyShowActions.includes("regenerate") ? (
            <RegenerateMessage
              type="button"
              aria-label={_({
                id: "MGQhyW" /* Regenerate message */,
              })}
              data-element-id="regenerate-message-button"
              {...tooltip(
                _({
                  id: "6exX-8" /* Regenerate */,
                }),
                { place: "top" },
              )}
              onClick={() => {
                onRegenerateMessage?.(message);
              }}
            >
              <RefreshIcon size="5" noShrink />
            </RegenerateMessage>
          ) : null}
          {isChatFeatureEnabled("messageActions.edit", chatFeatures) &&
          showEdit &&
          onlyShowActions.includes("edit") ? (
            <EditMessage
              aria-label={_({
                id: "QjH-ZX" /* Edit message */,
              })}
              data-element-id="edit-message-button"
              {...tooltip(
                editDisabled
                  ? _({
                      id: "SEDPsr" /* Edit is not supported */,
                    })
                  : _({
                      id: "ePK91l" /* Edit */,
                    }),
                { place: "top" },
              )}
              onClick={() => onEditMessage(index)}
              disabled={editDisabled}
            >
              <EditPencilIcon size="5" noShrink />
            </EditMessage>
          ) : null}
          {isChatFeatureEnabled("messageActions.copy", chatFeatures) &&
          showCopy &&
          onlyShowActions.includes("copy") ? (
            <CopyMessage
              aria-label={
                isCopied
                  ? _({
                      id: "oXMJEz" /* Copied message */,
                    })
                  : _({
                      id: "kPOw9O" /* Copy message */,
                    })
              }
              data-element-id="copy-message-button"
              {...tooltip(
                _({
                  id: "he3ygx" /* Copy */,
                }),
                { place: "top" },
              )}
              onClick={() => {
                if (textContent) {
                  navigator.clipboard.writeText(textContent);
                }
                setIsCopied(true);
              }}
              padding={isCopied ? "chip" : undefined}
              w={isCopied ? "fit" : "9"}
            >
              <OverlappingSquaresIcon size="5" noShrink />
              {isCopied ? (
                <span>
                  <Trans id="PiH3UR" /* Copied! */ />
                </span>
              ) : null}
            </CopyMessage>
          ) : null}
          {moreMenuItems.length > 0 && (
            <MoreActionsMenu
              aria-label={_({
                id: "3x-XhI" /* More message actions */,
              })}
              data-element-id="more-actions-menu-button"
            >
              <MenuDotsIcon />
            </MoreActionsMenu>
          )}
          <ResponseMoreMenuItems
            moreMenuItems={moreMenuItems}
            close={close}
            inlineStartPlace={inlineStartPlace}
          />
        </TimestampRow>
      )}
    </Menu>
  );
}
