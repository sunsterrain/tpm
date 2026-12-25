import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { OverlappingSquaresIcon } from "../icons/OverlappingSquaresIcon.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { ChatEditIcon } from "../icons/EditChatAndExternalLinkIcons.jsx";
import { Menu, MenuItem, Transition } from "@headlessui/react";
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
import { Box } from "../components/ui/Box.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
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
        <Stack
          role="group"
          aria-label={_({
            id: "-nYs0G" /* Message actions */,
          })}
          layout="row"
          align="center"
          justify="center"
          gap="1"
          position="absolute"
          px="1"
          py="1"
          fill="white"
          layer="10"
          clickThrough
          opacity="none"
          edge="end2"
          className={joinClassNames(
            "dark:bg-slate-950 rounded-[9px] shadow -bottom-6 group-hover:opacity-100 group-hover:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto",
            open && "!opacity-100 !pointer-events-auto",
          )}
        >
          {showTimestamp && (message.createdAt || message.updatedAt) && (
            <Stack
              tone="body"
              layout="row"
              align="center"
              textSize="xs"
              textAlign="center"
              weight="normal"
              fullHeight
              leading="none"
              ps="2.5"
              me="1.5"
            >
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
            </Stack>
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
              tone="strong"
              disabledOpacity="30"
              className="group/canvas-btn enabled:hover:bg-slate-900/20 enabled:active:bg-slate-900/25 dark:enabled:hover:bg-white/20 dark:enabled:active:bg-white/25"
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
              tone="strong"
              disabledOpacity="30"
              className="enabled:hover:bg-slate-900/20 enabled:active:bg-slate-900/25 dark:enabled:hover:bg-white/20 dark:enabled:active:bg-white/25"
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
              h="9"
              padding={isCopied ? "chip" : undefined}
              w={isCopied ? "fit" : "9"}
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
            <MenuTrigger
              aria-label={_({
                id: "3x-XhI" /* More message actions */,
              })}
              data-element-id="more-actions-menu-button"
              variant="menu"
              layout="rowCenter"
              box="9"
              rounded="lg"
              transition="all"
              overflowHidden
            >
              <MoreVerticalIcon className="w-5 h-5 shrink-0" />
            </MenuTrigger>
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
            <MenuPanel
              data-element-id="response-more-menu"
              anchor={{
                to: "bottom end",
              }}
              placement="floating"
              offset="2"
              layer="50"
              quiet
              className="pb-4 !overflow-visible"
            >
              <Box
                fill="popup"
                rounded="xl"
                px="2"
                py="2"
                shadow="md"
                className="ring-1 ring-black/5 dark:ring-white/[15%]"
              >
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
                        group
                        spaceX="2"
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
                      </Button>
                    )}
                  </MenuItem>
                ))}
              </Box>
            </MenuPanel>
          </Transition>
        </Stack>
      )}
    </Menu>
  );
}
