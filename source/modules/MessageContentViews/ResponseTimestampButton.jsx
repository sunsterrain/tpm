import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { OverlappingSquaresIcon } from "../icons/OverlappingSquaresIcon.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { ChatEditIcon } from "../icons/EditChatAndExternalLinkIcons.jsx";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import {
  formatLocalizedDate,
  isChatFeatureEnabled,
} from "../ChatUtilities.jsx";
import { Tooltip } from "react-tooltip";
import { Trans } from "@lingui/react";
import { RefreshIcon } from "../ChatStorage.jsx";
import { Fragment } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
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
  ee2: isCopied,
  textContent,
  setFlag,
  filtered,
  inlineStartPlace,
}) {
  return (
    <Menu as="div">
      {({ open, close }) => (
        <div
          role="group"
          aria-label={_({
            id: "-nYs0G" /* Message actions */,
          })}
          className={joinClassNames(
            "dark:bg-slate-950 px-1 py-1 bg-white rounded-[9px] shadow z-10",
            "absolute -bottom-6 end-2 items-center justify-center gap-1 flex opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto",
            open && "!opacity-100 !pointer-events-auto",
          )}
        >
          {showTimestamp && (message.createdAt || message.updatedAt) && (
            <div className="ps-2.5 h-full flex items-center me-1.5 text-center text-slate-600 dark:text-slate-400 text-xs font-normal leading-none">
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
              <button
                data-element-id="response-timestamp-button"
                id={`message-timestamp-${message.uuid}`}
                className="h-full flex items-center"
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
              </button>
            </div>
          )}
          {isChatFeatureEnabled("actionButtons.regenerate", chatFeatures) &&
          showRegenerate &&
          onlyShowActions.includes("regenerate") ? (
            <Button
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
              rounded="lg"
              layout="rowCenter"
              transition="all"
              box="9"
              position="relative"
              overflowHidden
              className="group/canvas-btn text-slate-900 dark:text-white enabled:hover:bg-slate-900/20 enabled:active:bg-slate-900/25 dark:enabled:hover:bg-white/20 dark:enabled:active:bg-white/25 disabled:opacity-30"
            >
              <RefreshIcon className="w-5 h-5 shrink-0" />
            </Button>
          ) : null}
          {isChatFeatureEnabled("messageActions.edit", chatFeatures) &&
          showEdit &&
          onlyShowActions.includes("edit") ? (
            <Button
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
              rounded="lg"
              layout="rowCenter"
              transition="all"
              box="9"
              overflowHidden
              className="text-slate-900 dark:text-white enabled:hover:bg-slate-900/20 enabled:active:bg-slate-900/25 dark:enabled:hover:bg-white/20 dark:enabled:active:bg-white/25 disabled:opacity-30"
            >
              <EditPencilIcon className="w-5 h-5 shrink-0" />
            </Button>
          ) : null}
          {isChatFeatureEnabled("messageActions.copy", chatFeatures) &&
          showCopy &&
          onlyShowActions.includes("copy") ? (
            <Button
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
                setFlag(true);
              }}
              variant="menu"
              rounded="lg"
              layout="rowCenter"
              gap="1.5"
              transition="all"
              scale="sm"
              overflowHidden
              className={joinClassNames("h-9", isCopied ? "w-fit px-2" : "w-9")}
            >
              <OverlappingSquaresIcon className="w-5 h-5 shrink-0" />
              {isCopied ? (
                <span>
                  <Trans id="PiH3UR" /* Copied! */ />
                </span>
              ) : null}
            </Button>
          ) : null}
          {filtered.length > 0 && (
            <MenuButton
              aria-label={_({
                id: "3x-XhI" /* More message actions */,
              })}
              data-element-id="more-actions-menu-button"
              className="w-9 h-9 rounded-lg text-slate-900 dark:text-white hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 transition-all flex overflow-hidden items-center justify-center"
            >
              <MoreVerticalIcon className="w-5 h-5 shrink-0" />
            </MenuButton>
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
            <MenuItems
              data-element-id="response-more-menu"
              anchor={{
                to: "bottom end",
              }}
              className="absolute z-50 mt-2 pb-4 focus:outline-none !overflow-visible"
            >
              <div className="px-2 py-2 rounded-xl bg-white dark:bg-[--main-dark-popup-color] shadow-md ring-1 ring-black/5 dark:ring-white/[15%] ">
                {filtered.map((item) => (
                  <MenuItem key={item.id}>
                    {({ focus }) => (
                      <Button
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
                        rounded="lg"
                        layout="row"
                        fullWidth
                        scale="sm"
                        padding="slim"
                        wrap="nowrap"
                        noShrink
                        antialiased
                        className={joinClassNames(
                          "group min-w-[90px] space-x-2",
                          item.className,
                          focus
                            ? "bg-slate-900/20 dark:bg-white/20"
                            : "text-slate-900 dark:text-white active:bg-slate-900/25 dark:active:bg-white/25",
                        )}
                      >
                        <item.Icon className={joinClassNames("w-4 h-4")} />
                        <span>{item.label}</span>
                      </Button>
                    )}
                  </MenuItem>
                ))}
              </div>
            </MenuItems>
          </Transition>
        </div>
      )}
    </Menu>
  );
}
