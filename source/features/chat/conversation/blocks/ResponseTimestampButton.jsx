import { OverlappingSquaresIcon } from "../../../../shared/icons/OverlappingSquaresIcon.jsx";
import { EditPencilIcon } from "../../../../shared/icons/EditPencilIcon.jsx";
import { ChatEditIcon } from "../../../../shared/icons/EditChatAndExternalLinkIcons.jsx";
import { Menu, MenuItem, Transition } from "@headlessui/react";
import { formatLocalizedDate } from "../../../../shared/utils/formatLocalizedDate.js";
import { isChatFeatureEnabled } from "../../chatFeatures.js";
import { Tooltip } from "react-tooltip";
import { Trans } from "@lingui/react";
import { RefreshIcon } from "../../../../services/storage/ChatStorage.jsx";
import { Fragment } from "react";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import { Button } from "../../../../shared/ui/Button.jsx";
import { joinClassNames } from "../../../../shared/utils/joinClassNames.js";
import { MenuDotsIcon } from "../../../../shared/ui/icons/MenuDotsIcon.jsx";
import {
  CopyMessage,
  EditMessage,
  MoreActionsMenu,
  RegenerateMessage,
  ResponseMenuCard,
  ResponseMoreMenu,
  ResponseMoreMenuItem,
  TimestampRow,
  TimestampText,
} from "./ResponseTimestampButtonElements.jsx";

export function ResponseTimestampButton({
  _,
  showTimestamp,
  message,
  formatLocalizedDateResult,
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
  filtered,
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
            <TimestampText>
              <Tooltip
                anchorSelect={`#message-timestamp-${message.uuid}`}
                place="top"
                style={{
                  zIndex: 1e3,
                }}
              >
                <Stack textSize="xs" textAlign="start">
                  {message.createdAt && (
                    <div>
                      <Trans
                        id="SgsNps"
                        /* Sent at {sentAt} */ values={{
                          sentAt: formatLocalizedDateResult,
                        }}
                      />
                    </div>
                  )}
                  {message.updatedAt && (
                    <div>
                      <Trans
                        id="F0M4Lo"
                        /* Edited at {editedAt} */ values={{
                          editedAt,
                        }}
                      />
                    </div>
                  )}
                </Stack>
              </Tooltip>
              <Button
                data-element-id="response-timestamp-button"
                id={`message-timestamp-${message.uuid}`}
                layout="row"
                fullHeight
                onClick={pinMessageToUrl}
              >
                {message.updatedAt ? (
                  <>
                    <ChatEditIcon className="me-0.5 h-3 w-3" />
                    {formatLocalizedDate(new Date(message.updatedAt), "HH:mm")}
                  </>
                ) : (
                  formatLocalizedDate(new Date(message.createdAt), "HH:mm")
                )}
              </Button>
            </TimestampText>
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
          {filtered.length > 0 && (
            <MoreActionsMenu
              aria-label={_({
                id: "3x-XhI" /* More message actions */,
              })}
              data-element-id="more-actions-menu-button"
            >
              <MenuDotsIcon />
            </MoreActionsMenu>
          )}
          <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="opacity-0"
            beforeLeave={() => {
              document.querySelector("html").style.overflow = "hidden";
            }}
            afterLeave={() => {
              document.querySelector("html").style.overflow = "auto";
            }}
          >
            <ResponseMoreMenu
              data-element-id="response-more-menu"
              anchor={{
                to: "bottom end",
              }}
              className="pb-4 !overflow-visible"
            >
              <ResponseMenuCard>
                {filtered.map((item) => (
                  <MenuItem key={item.id}>
                    {({ focus }) => (
                      <ResponseMoreMenuItem
                        data-element-id="response-more-menu-item"
                        data-element-key={item.id}
                        onClickCapture={(event) => {
                          item.onClick(event);
                          if (item.closeOnClick) {
                            close();
                          }
                        }}
                        data-tooltip-id={item.tooltip ? "global" : undefined}
                        data-tooltip-content={item.tooltip}
                        data-tooltip-place={inlineStartPlace}
                        className={joinClassNames(
                          "min-w-[90px]",
                          focus
                            ? "bg-slate-900/20 dark:bg-white/20"
                            : "text-slate-900 dark:text-white active:bg-slate-900/25 dark:active:bg-white/25",
                          item.className,
                        )}
                      >
                        <item.Icon className={joinClassNames("w-4 h-4")} />
                        <span>{item.label}</span>
                      </ResponseMoreMenuItem>
                    )}
                  </MenuItem>
                ))}
              </ResponseMenuCard>
            </ResponseMoreMenu>
          </Transition>
        </TimestampRow>
      )}
    </Menu>
  );
}
