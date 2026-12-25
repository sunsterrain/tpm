import { ResponseTimestampDetails } from "./ResponseTimestampDetails.jsx";
import { ResponseMoreMenuItems } from "./ResponseMoreMenuItems.jsx";
import { OverlappingSquaresIcon } from "../../../../shared/icons/OverlappingSquaresIcon.jsx";
import { EditPencilIcon } from "../../../../shared/icons/EditPencilIcon.jsx";

import { Menu } from "@headlessui/react";

import { isChatFeatureEnabled } from "../../chatFeatures.js";

import { Trans } from "@lingui/react";
import { RefreshIcon } from "../../../../shared/icons/RefreshIcon.jsx";

import { joinClassNames } from "../../../../shared/utils/joinClassNames.js";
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
  editedAt,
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
          className={joinClassNames(
            "dark:bg-slate-950 rounded-[9px] shadow -bottom-6 group-hover:opacity-100 group-hover:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto",
            open && "!opacity-100 !pointer-events-auto",
          )}
        >
          {showTimestamp && (message.createdAt || message.updatedAt) && (
            <ResponseTimestampDetails
              message={message}
              createdAtLabel={createdAtLabel}
              editedAt={editedAt}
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
              data-tooltip-id="global"
              data-tooltip-content={_({
                id: "6exX-8" /* Regenerate */,
              })}
              data-tooltip-place="top"
              onClick={() => {
                onRegenerateMessage?.(message);
              }}
            >
              <RefreshIcon className="w-5 h-5 shrink-0" />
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
              data-tooltip-id="global"
              data-tooltip-content={
                editDisabled
                  ? _({
                      id: "SEDPsr" /* Edit is not supported */,
                    })
                  : _({
                      id: "ePK91l" /* Edit */,
                    })
              }
              data-tooltip-place="top"
              onClick={() => onEditMessage(index)}
              disabled={editDisabled}
            >
              <EditPencilIcon className="w-5 h-5 shrink-0" />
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
              data-tooltip-id="global"
              data-tooltip-content={_({
                id: "he3ygx" /* Copy */,
              })}
              data-tooltip-place="top"
              onClick={() => {
                if (textContent) {
                  navigator.clipboard.writeText(textContent);
                }
                setIsCopied(true);
              }}
              padding={isCopied ? "chip" : undefined}
              w={isCopied ? "fit" : "9"}
            >
              <OverlappingSquaresIcon className="w-5 h-5 shrink-0" />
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
